import { Select } from "antd";
import { GlobalOutlined } from "@ant-design/icons";
import { useTranslation } from "../../i18n/hooks";
import { SUPPORTED_LANGUAGES } from "../../i18n/config";
import "./languageSwitcher.css";

/**
 * LanguageSwitcher - Component for switching between languages
 * Updates route with language prefix when changed
 */
export function LanguageSwitcher() {
  const { locale, changeLanguage } = useTranslation();

  const languageOptions = Object.values(SUPPORTED_LANGUAGES).map((lang) => ({
    label: lang.name,
    value: lang.code,
  }));

  return (
    <Select
      value={locale}
      onChange={changeLanguage}
      options={languageOptions}
      className="language-switcher"
      size="small"
      suffixIcon={<GlobalOutlined />}
      bordered={false}
    />
  );
}

