import { Empty, Typography } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import { designTokens } from "../../theme";
import { useTranslation } from "../../i18n/hooks";

/**
 * UIEmpty - Beautiful empty state component
 * 
 * @param {string} title - Title text
 * @param {string} description - Description text
 * @param {ReactNode} icon - Custom icon
 * @param {ReactNode} action - Action button/link
 */
export function UIEmpty({
  title,
  description,
  icon,
  action,
  style,
}) {
  const { t } = useTranslation();
  const displayTitle = title || t("common.noData");
  return (
    <div
      className="ui-fade-in"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: `${designTokens.spacing2xl}px ${designTokens.spacingLg}px`,
        textAlign: "center",
        ...style,
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${designTokens.colorBgContainer} 0%, ${designTokens.colorBgElevated} 100%)`,
          borderRadius: designTokens.radiusXl,
          marginBottom: designTokens.spacingLg,
          fontSize: 32,
          color: designTokens.colorTextTertiary,
        }}
      >
        {icon || <InboxOutlined />}
      </div>
      <Typography.Title
        level={4}
        style={{
          margin: 0,
          marginBottom: designTokens.spacingXs,
          color: designTokens.colorText,
        }}
      >
        {displayTitle}
      </Typography.Title>
      {description && (
        <Typography.Paragraph
          type="secondary"
          style={{
            margin: 0,
            marginBottom: action ? designTokens.spacingMd : 0,
            maxWidth: 300,
          }}
        >
          {description}
        </Typography.Paragraph>
      )}
      {action}
    </div>
  );
}



