import { Divider } from "antd";
import { designTokens } from "../../theme";

/**
 * UIDivider - Enhanced divider with gradient option and size control
 *
 * @param {boolean} gradient - Use gradient style
 * @param {string} size - Size of the divider spacing: "xs" | "sm" | "md" | "lg" | "xl"
 */
export function UIDivider({
  gradient = false,
  size = "md",
  style,
  className = "",
  children,
  ...props
}) {
  // Map size to spacing tokens
  const sizeMap = {
    xs: designTokens.spacingXs,
    sm: designTokens.spacingSm,
    md: designTokens.spacingMd,
    lg: designTokens.spacingLg,
    xl: designTokens.spacingXl,
  };

  const marginSize = sizeMap[size] || sizeMap.md;

  const dividerStyle = {
    margin: `${marginSize}px 0`,
    ...style,
  };

  if (gradient && !children) {
    return (
      <div
        className={`ui-divider-gradient ${className}`}
        style={dividerStyle}
      />
    );
  }

  return (
    <Divider
      className={className}
      style={{
        borderColor: designTokens.colorBorderSecondary,
        ...dividerStyle,
      }}
      {...props}
    >
      {children}
    </Divider>
  );
}


