import { useEffect } from "react";
import { useParams } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setLanguage, selectLocale, initializeLanguage } from "../../store/slices/languageSlice";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "../../i18n/config";
import "../../i18n/config"; // Initialize i18n

/**
 * LanguageBootstrap - Syncs route locale with Redux state and i18n
 * This component should be mounted once at the app root
 */
export function LanguageBootstrap() {
  const params = useParams();
  const dispatch = useAppDispatch();
  const currentLocale = useAppSelector(selectLocale);
  const { i18n } = useTranslation();

  useEffect(() => {
    // Get locale from route params (e.g., /en/..., /ru/...)
    const routeLocale = params.locale || DEFAULT_LANGUAGE;
    
    // Validate locale is supported
    const locale = SUPPORTED_LANGUAGES[routeLocale] ? routeLocale : DEFAULT_LANGUAGE;

    // Initialize language on first mount if not set
    if (!currentLocale || currentLocale === DEFAULT_LANGUAGE && locale !== DEFAULT_LANGUAGE) {
      dispatch(initializeLanguage(locale));
    }

    // Update Redux state if locale changed
    if (locale !== currentLocale && currentLocale) {
      dispatch(setLanguage(locale));
    }

    // Update i18n language if different
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [params.locale, currentLocale, dispatch, i18n]);

  return null;
}

