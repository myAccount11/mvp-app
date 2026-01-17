import { redirect } from "react-router";
import { DEFAULT_LANGUAGE } from "../i18n/config";

/**
 * Root redirect - redirects to default language route (Russian)
 */
export async function loader() {
  // Always redirect to default language (Russian)
  return redirect(`/${DEFAULT_LANGUAGE}/movies/popular`);
}

