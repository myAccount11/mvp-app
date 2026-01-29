import { createCache, extractStyle, StyleProvider } from "@ant-design/cssinjs";
import { createReadableStreamFromReadable } from "@react-router/node";
import { PassThrough, Transform } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { ServerRouter } from "react-router";
import { getLocaleFromPathname } from "./i18n/config";
import i18n from "./i18n/config";

/**
 * Fix AntD v5 "flash of unstyled content" on reload by extracting css-in-js
 * styles on the server and injecting them into the initial HTML head.
 *
 * We still keep streaming SSR, but we capture styles from the shell render
 * and inject them into the first bytes sent to the client.
 */

export const streamTimeout = 5_000;

const HEAD_CLOSE = "</head>";

export default function handleRequest(
  request,
  responseStatusCode,
  responseHeaders,
  routerContext,
  loadContext
) {
  // Set i18n language from request URL so server-rendered HTML is in the
  // correct language (avoids flash of Russian then English on /en/... reload)
  try {
    const url = new URL(request.url);
    const locale = getLocaleFromPathname(url.pathname);
    i18n.language = locale;
  } catch (_) {
    // keep default language if URL parsing fails
  }

  // https://httpwg.org/specs/rfc9110.html#HEAD
  if (request.method.toUpperCase() === "HEAD") {
    return new Response(null, {
      status: responseStatusCode,
      headers: responseHeaders,
    });
  }

  return new Promise((resolve, reject) => {
    let shellRendered = false;

    // To avoid AntD style flashing, we wait for the full render so the css-in-js
    // cache is complete before we inject into <head>.
    const readyOption = "onAllReady";

    // Abort the rendering stream after the `streamTimeout` so it has time to
    // flush down the rejected boundaries
    let timeoutId = setTimeout(() => abort(), streamTimeout + 1000);

    const cache = createCache();

    const { pipe, abort } = renderToPipeableStream(
      <StyleProvider cache={cache}>
        <ServerRouter context={routerContext} url={request.url} />
      </StyleProvider>,
      {
        [readyOption]() {
          shellRendered = true;

          const body = new PassThrough({
            final(callback) {
              clearTimeout(timeoutId);
              timeoutId = undefined;
              callback();
            },
          });

          // Inject extracted AntD styles into the first chunk by transforming
          // the HTML stream before any bytes are sent.
          const styleTags = extractStyle(cache);

          let injected = false;
          let buffered = "";
          const transform = new Transform({
            transform(chunk, _encoding, callback) {
              if (injected || !styleTags) {
                this.push(chunk);
                callback();
                return;
              }

              buffered += chunk.toString("utf8");
              const idx = buffered.indexOf(HEAD_CLOSE);
              if (idx === -1) {
                // Keep buffering until we see </head> (it may be split across chunks).
                callback();
                return;
              }

              const before = buffered.slice(0, idx);
              const after = buffered.slice(idx);
              this.push(`${before}${styleTags}${after}`, "utf8");
              buffered = "";
              injected = true;
              callback();
            },
            flush(callback) {
              if (!injected && buffered) {
                this.push(buffered, "utf8");
              }
              callback();
            },
          });

          responseHeaders.set("Content-Type", "text/html");

          pipe(body);
          body.pipe(transform);

          const stream = createReadableStreamFromReadable(transform);
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode,
            })
          );
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        },
      }
    );
  });
}


