import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enTranslations from "./locales/en.json";
import ruTranslations from "./locales/ru.json";

// Supported languages
export const SUPPORTED_LANGUAGES = {
  en: { code: "en", name: "English", tmdbCode: "en-US" },
  ru: { code: "ru", name: "Русский", tmdbCode: "ru-RU" },
};

// Default language - Russian
export const DEFAULT_LANGUAGE = "ru";

// Get TMDB language code from locale
export function getTmdbLanguageCode(locale) {
  const lang = SUPPORTED_LANGUAGES[locale] || SUPPORTED_LANGUAGES[DEFAULT_LANGUAGE];
  return lang.tmdbCode;
}

/**
 * Parse locale from pathname (e.g. /en/movies -> "en", /ru/tv -> "ru").
 * Used on client (window.location.pathname) and server (request URL path) so
 * first paint and API calls use the correct language without flash.
 */
export function getLocaleFromPathname(pathname) {
  if (!pathname || typeof pathname !== "string") return DEFAULT_LANGUAGE;
  const match = pathname.match(/^\/(en|ru)(\/|$)/);
  return match && SUPPORTED_LANGUAGES[match[1]] ? match[1] : DEFAULT_LANGUAGE;
}

// Initialize i18n
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      ru: {
        translation: ruTranslations,
      },
    },
    fallbackLng: DEFAULT_LANGUAGE,
    defaultNS: "translation",
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      // Detect language from URL path segment, then localStorage, then navigator
      order: ["path", "localStorage", "cookie", "navigator"],
      lookupFromPathIndex: 0,
      lookupLocalStorage: "i18nextLng",
      lookupCookie: "i18nextLng",
      caches: ["localStorage", "cookie"],
      checkWhitelist: true,
    },
    react: {
      useSuspense: false, // Disable suspense for SSR compatibility
    },
  });

export default i18n;

