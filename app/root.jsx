import {
  isRouteErrorResponse,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
} from "react-router";

import "antd/dist/reset.css";
import "./app.css";
import { AppShell } from "./layouts/AppShell/index.jsx";
import { Button, Result, Typography } from "antd";

import interCssHref from "@fontsource/inter/latin.css?url";
import interLatin400Woff2 from "@fontsource/inter/files/inter-latin-400-normal.woff2?url";
import interLatin600Woff2 from "@fontsource/inter/files/inter-latin-600-normal.woff2?url";

export const links = () => [
  // Local Inter font (preload + stylesheet) to avoid font flashing on reload.
  {
    rel: "preload",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
    href: interLatin400Woff2,
  },
  {
    rel: "preload",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
    href: interLatin600Woff2,
  },
  { rel: "stylesheet", href: interCssHref },
];

/**
 * Critical CSS for responsive visibility (header + filter page).
 * Inlined so correct layout (desktop vs mobile) applies on first paint before
 * component stylesheets load, avoiding flash of mobile UI on desktop reload.
 */
const CRITICAL_RESPONSIVE_CSS = `
  .header-mobile-only,
  .header-mobile-menu-button { display: none !important; }
  .filter-mobile-button { display: none !important; }
  @media (max-width: 991px) {
    .header-desktop-only { display: none !important; }
    .header-mobile-only,
    .header-mobile-menu-button { display: inline-flex !important; }
    .filter-mobile-button { display: inline-flex !important; }
    .filter-sidebar-desktop { display: none !important; }
  }
`;

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_RESPONSIVE_CSS }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <AppShell />;
}

export function ErrorBoundary({ error }) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <div style={{ padding: 16 }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <Result
          status={message === "404" ? "404" : "error"}
          title={message}
          subTitle={details}
          extra={[
            <Button key="home" type="primary" href="/">
              Back Home
            </Button>,
          ]}
        />
        {stack ? (
          <Typography.Paragraph>
            <pre style={{ overflowX: "auto" }}>
              <code>{stack}</code>
            </pre>
          </Typography.Paragraph>
        ) : null}
      </div>
    </div>
  );
}
