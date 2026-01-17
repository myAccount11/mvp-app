import { Typography, Space } from "antd";
import { designTokens } from "../../theme";

/**
 * UIPageHeader - Consistent page header with title and optional subtitle
 * 
 * @param {string} title - Page title
 * @param {string} subtitle - Optional subtitle/description
 * @param {ReactNode} extra - Optional extra content (buttons, etc.)
 * @param {boolean} gradient - Use gradient text for title
 */
export function UIPageHeader({
  title,
  subtitle,
  extra,
  gradient = false,
  style,
  children,
}) {
  return (
    <div
      className="ui-fade-in"
      style={{
        marginBottom: designTokens.spacingLg,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: designTokens.spacingMd,
        }}
      >
        <Space direction="vertical" size={4}>
          <Typography.Title
            level={2}
            className={gradient ? "ui-text-gradient" : ""}
            style={{
              margin: 0,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </Typography.Title>
          {subtitle && (
            <Typography.Paragraph
              type="secondary"
              style={{
                margin: 0,
                fontSize: designTokens.fontSizeMd,
                maxWidth: 600,
              }}
            >
              {subtitle}
            </Typography.Paragraph>
          )}
        </Space>
        {extra && <div>{extra}</div>}
      </div>
      {children}
    </div>
  );
}



