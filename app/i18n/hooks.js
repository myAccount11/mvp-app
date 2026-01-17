import { useTranslation as useI18nextTranslation } from "react-i18next";
import { useParams, useLocation, useNavigate } from "react-router";
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, getTmdbLanguageCode } from "./config";

/**
 * Custom hook to get current locale from route params
 */
export function useLocale() {
  const params = useParams();
  const locale = params.locale || DEFAULT_LANGUAGE;
  
  // Validate locale is supported
  if (!SUPPORTED_LANGUAGES[locale]) {
    return DEFAULT_LANGUAGE;
  }
  
  return locale;
}

/**
 * Custom hook to get current language with TMDB code
 */
export function useLanguage() {
  const locale = useLocale();
  return {
    locale,
    tmdbCode: getTmdbLanguageCode(locale),
    ...SUPPORTED_LANGUAGES[locale],
  };
}

/**
 * Enhanced translation hook that includes locale utilities
 */
export function useTranslation(namespace = "translation") {
  const { t, i18n } = useI18nextTranslation(namespace);
  const locale = useLocale();
  const navigate = useNavigate();
  const location = useLocation();

  // Change language and update route
  const changeLanguage = (newLocale) => {
    if (!SUPPORTED_LANGUAGES[newLocale]) {
      return;
    }

    // Update i18n language first
    i18n.changeLanguage(newLocale);

    // Update route with new locale prefix
    const pathWithoutLocale = location.pathname.replace(/^\/(en|ru)/, "") || "/";
    const newPath = `/${newLocale}${pathWithoutLocale}`;
    navigate(newPath);
  };

  return {
    t,
    i18n,
    locale,
    changeLanguage,
    language: locale,
    tmdbCode: getTmdbLanguageCode(locale),
  };
}

/**
 * Hook to create localized route path
 */
export function useLocalizedPath() {
  const locale = useLocale();
  const location = useLocation();

  /**
   * Get localized path with current locale prefix
   * @param {string} path - Path without locale prefix (e.g., "/movies/popular")
   * @returns {string} Localized path (e.g., "/en/movies/popular")
   */
  const getLocalizedPath = (path) => {
    // Remove leading slash if present
    const cleanPath = path.startsWith("/") ? path.slice(1) : path;
    // Remove any existing locale prefix
    const pathWithoutLocale = cleanPath.replace(/^(en|ru)\//, "");
    return `/${locale}/${pathWithoutLocale}`;
  };

  /**
   * Get current path without locale prefix
   */
  const getPathWithoutLocale = () => {
    return location.pathname.replace(/^\/(en|ru)/, "") || "/";
  };

  return {
    getLocalizedPath,
    getPathWithoutLocale,
    locale,
  };
}

