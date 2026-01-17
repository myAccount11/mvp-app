import { Outlet, useParams } from "react-router";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setLanguage, initializeLanguage, invalidateTmdbQueries } from "../store/slices/languageSlice";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "../i18n/config";

/**
 * Locale layout - handles language prefix in routes
 * Route pattern: /:locale/...
 * Validates locale and syncs with Redux and i18n
 */
export async function loader({ params }) {
  // Validate locale on server side
  const locale = params.locale || DEFAULT_LANGUAGE;
  const validLocale = SUPPORTED_LANGUAGES[locale] ? locale : DEFAULT_LANGUAGE;
  
  // If invalid locale, could redirect here, but for now just return null
  return null;
}

export default function LocaleLayout() {
  const params = useParams();
  const dispatch = useAppDispatch();
  const currentLocale = useAppSelector((state) => state.language?.locale);
  const { i18n } = useTranslation();
  
  const routeLocale = params.locale || DEFAULT_LANGUAGE;
  
  useEffect(() => {
    // Validate locale is supported
    const validLocale = SUPPORTED_LANGUAGES[routeLocale] ? routeLocale : DEFAULT_LANGUAGE;
    
    // Initialize language on first mount if not set
    if (!currentLocale || currentLocale === DEFAULT_LANGUAGE && validLocale !== DEFAULT_LANGUAGE) {
      dispatch(initializeLanguage(validLocale));
      if (i18n.language !== validLocale) {
        i18n.changeLanguage(validLocale);
      }
      return;
    }
    
    // Update Redux state and i18n language if locale changed
    if (validLocale !== currentLocale) {
      dispatch(setLanguage(validLocale));
      if (i18n.language !== validLocale) {
        i18n.changeLanguage(validLocale);
      }
      // Invalidate TMDB queries to force refetch with new language
      dispatch(invalidateTmdbQueries());
    } else if (i18n.language !== validLocale) {
      // Just update i18n if Redux state is correct but i18n is not
      i18n.changeLanguage(validLocale);
    }
  }, [routeLocale, currentLocale, dispatch, i18n]);

  return <Outlet />;
}

