import { Outlet, useParams } from "react-router";
import { useEffect } from "react";
import { useAppDispatch } from "../store/hooks";
import { setLanguage } from "../store/slices/languageSlice";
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
  const { i18n } = useTranslation();
  
  const locale = params.locale || DEFAULT_LANGUAGE;
  
  useEffect(() => {
    // Validate locale is supported
    const validLocale = SUPPORTED_LANGUAGES[locale] ? locale : DEFAULT_LANGUAGE;
    
    // Update Redux state
    dispatch(setLanguage(validLocale));
    
    // Update i18n language
    if (i18n.language !== validLocale) {
      i18n.changeLanguage(validLocale);
    }
  }, [locale, dispatch, i18n]);

  return <Outlet />;
}

