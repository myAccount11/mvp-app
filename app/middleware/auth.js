import { redirect } from "react-router";
import { getStoredToken } from "../services/api/authToken";

const COOKIE_KEY = "mvp_app_token";

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  }
  return out;
}

/**
 * Read token from request cookies (for SSR middleware).
 */
export function getTokenFromRequest(request) {
  const auth = request.headers.get("authorization") || request.headers.get("Authorization");
  if (auth && auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  const cookieHeader = request.headers.get("cookie");
  const cookies = parseCookies(cookieHeader);
  return cookies[COOKIE_KEY] || null;
}

// ─────────────────────────────────────────────────────────────
// SERVER middleware (reads from request cookies)
// ─────────────────────────────────────────────────────────────
export function requireAuthMiddleware() {
  return async ({ request }, next) => {
    const token = getTokenFromRequest(request);
    if (!token) {
      // Extract locale from URL path (e.g., /en/movies -> en, /ru/tv -> ru)
      const url = new URL(request.url);
      const pathParts = url.pathname.split("/").filter(Boolean);
      const locale = pathParts[0] === "en" || pathParts[0] === "ru" ? pathParts[0] : "en";
      throw redirect(`/${locale}/login`);
    }
    return next();
  };
}

export function redirectIfAuthedMiddleware() {
  return async ({ request }, next) => {
    const token = getTokenFromRequest(request);
    if (token) {
      // Extract locale from URL path
      const url = new URL(request.url);
      const pathParts = url.pathname.split("/").filter(Boolean);
      const locale = pathParts[0] === "en" || pathParts[0] === "ru" ? pathParts[0] : "en";
      throw redirect(`/${locale}/movies/popular`);
    }
    return next();
  };
}

// ─────────────────────────────────────────────────────────────
// CLIENT middleware (reads from localStorage)
// ─────────────────────────────────────────────────────────────
export function requireAuthClientMiddleware() {
  return async ({ location }, next) => {
    const token = getStoredToken();
    if (!token) {
      // Extract locale from current location pathname
      const pathParts = location.pathname.split("/").filter(Boolean);
      const locale = pathParts[0] === "en" || pathParts[0] === "ru" ? pathParts[0] : "en";
      throw redirect(`/${locale}/login`);
    }
    return next();
  };
}

export function redirectIfAuthedClientMiddleware() {
  return async ({ location }, next) => {
    const token = getStoredToken();
    if (token) {
      // Extract locale from current location pathname
      const pathParts = location.pathname.split("/").filter(Boolean);
      const locale = pathParts[0] === "en" || pathParts[0] === "ru" ? pathParts[0] : "en";
      throw redirect(`/${locale}/movies/popular`);
    }
    return next();
  };
}



