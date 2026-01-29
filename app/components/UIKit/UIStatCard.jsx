import { Typography } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import { UICard } from "./UICard";
import { designTokens } from "../../theme";
import { useTranslation } from "../../i18n/hooks";

/**
 * UIStatCard - Statistics card with optional trend indicator
 * 
 * @param {string} title - Stat title/label
 * @param {string|number} value - Main value to display
 * @param {string} prefix - Value prefix (e.g., "$")
 * @param {string} suffix - Value suffix (e.g., "%")
 * @param {number} trend - Percentage change (positive/negative)
 * @param {ReactNode} icon - Optional icon
 * @param {string} variant - Card variant
 */
export function UIStatCard({
  title,
  value,
  prefix,
  suffix,
  trend,
  icon,
  variant = "default",
  style,
}) {
  const { t } = useTranslation();
  const isPositiveTrend = trend > 0;
  const isNegativeTrend = trend < 0;

  return (
    <UICard variant={variant} style={style}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <Typography.Text
            type="secondary"
            style={{
              fontSize: designTokens.fontSizeSm,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {title}
          </Typography.Text>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: designTokens.spacingXs,
              marginTop: designTokens.spacingXs,
            }}
          >
            {prefix && (
              <Typography.Text
                style={{
                  fontSize: designTokens.fontSizeLg,
                  color: designTokens.colorTextSecondary,
                }}
              >
                {prefix}
              </Typography.Text>
            )}
            <Typography.Title
              level={2}
              style={{
                margin: 0,
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              {value}
            </Typography.Title>
            {suffix && (
              <Typography.Text
                style={{
                  fontSize: designTokens.fontSizeLg,
                  color: designTokens.colorTextSecondary,
                }}
              >
                {suffix}
              </Typography.Text>
            )}
          </div>
          {trend !== undefined && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: designTokens.spacingXs,
                marginTop: designTokens.spacingSm,
                fontSize: designTokens.fontSizeSm,
                color: isPositiveTrend
                  ? designTokens.colorSuccess
                  : isNegativeTrend
                  ? designTokens.colorError
                  : designTokens.colorTextSecondary,
              }}
            >
              {isPositiveTrend && <ArrowUpOutlined />}
              {isNegativeTrend && <ArrowDownOutlined />}
              <span>{Math.abs(trend)}%</span>
              <Typography.Text
                type="secondary"
                style={{ fontSize: designTokens.fontSizeXs }}
              >
                {t("common.vsLastPeriod")}
              </Typography.Text>
            </div>
          )}
        </div>
        {icon && (
          <div
            style={{
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `linear-gradient(135deg, ${designTokens.colorBgContainer} 0%, ${designTokens.colorBgSpotlight} 100%)`,
              borderRadius: designTokens.radiusMd,
              fontSize: 20,
              color: designTokens.colorPrimary,
            }}
          >
            {icon}
          </div>
        )}
      </div>
    </UICard>
  );
}



