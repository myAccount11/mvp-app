import { redirect } from "react-router";
import { DEFAULT_LANGUAGE } from "../i18n/config";

export async function loader({ params }) {
  const locale = params.locale || DEFAULT_LANGUAGE;
  return redirect(`/${locale}/movies/popular`);
}
