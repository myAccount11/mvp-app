import { Card } from "antd";
import { designTokens } from "../../theme";

/**
 * UICard - Enhanced card component with multiple variants
 * 
 * @param {string} variant - "default" | "glass" | "elevated" | "gradient-border"
 * @param {boolean} hoverable - Enable hover lift effect
 * @param {boolean} glow - Add glow effect behind card
 */
export function UICard({
  variant = "default",
  hoverable = false,
  glow = false,
  style,
  className = "",
  children,
  ...props
}) {
  const variantClasses = {
    default: "",
    glass: "ui-card-glass",
    elevated: "ui-card-elevated",
    "gradient-border": "ui-card-gradient-border",
  };

  const variantStyles = {
    default: {
      background: designTokens.colorBgElevated,
      border: `1px solid ${designTokens.colorBorderSecondary}`,
    },
    glass: {},
    elevated: {},
    "gradient-border": {},
  };

  const combinedClassName = [
    variantClasses[variant],
    hoverable && "ui-hover-lift",
    glow && "ui-glow",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Card
      className={combinedClassName}
      style={{
        borderRadius: designTokens.radiusLg,
        ...variantStyles[variant],
        ...style,
      }}
      {...props}
    >
      {children}
    </Card>
  );
}



