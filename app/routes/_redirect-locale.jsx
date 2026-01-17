import { redirect } from "react-router";
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from "../i18n/config";

/**
 * Helper function to parse cookies from cookie header
 */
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
 * Redirect route - adds language prefix to paths without locale
 * This catches routes like /movies/popular and redirects to the user's preferred language
 */
export async function loader({ request }) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  
  // Remove leading slash and get the path after root
  const path = pathname.replace(/^\//, "");
  
  // Check if path already has a language prefix
  const pathParts = path.split("/");
  const firstPart = pathParts[0];
  
  // Exclude API routes from redirect
  if (firstPart === "api") {
    return null; // Let the API route handler deal with it
  }
  
  // If first part is a valid locale, don't redirect
  if (firstPart === "en" || firstPart === "ru") {
    return null; // Let the route handler deal with it
  }
  
  // Try to get preferred language from cookies (set by i18next-browser-languagedetector)
  let preferredLanguage = DEFAULT_LANGUAGE;
  const cookieHeader = request.headers.get("cookie");
  if (cookieHeader) {
    const cookies = parseCookies(cookieHeader);
    // i18next stores language in localStorage/cookies with key "i18nextLng"
    const storedLang = cookies["i18nextLng"];
    if (storedLang && SUPPORTED_LANGUAGES[storedLang]) {
      preferredLanguage = storedLang;
    }
  }
  
  // Redirect to preferred language (or default) with the same path
  return redirect(`/${preferredLanguage}/${path || "movies/popular"}`);
}

export default function RedirectLocale() {
  return null;
}
