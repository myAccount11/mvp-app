import { designTokens } from "../../theme";

/**
 * UIBadge - Status badge component
 * 
 * @param {string} variant - "default" | "success" | "warning" | "error" | "info" | "primary"
 * @param {boolean} pulse - Add pulse animation
 * @param {boolean} dot - Show as dot only (no text)
 */
export function UIBadge({
  variant = "default",
  pulse = false,
  dot = false,
  style,
  className = "",
  children,
}) {
  const variants = {
    default: {
      background: designTokens.colorBgContainer,
      color: designTokens.colorTextSecondary,
      border: `1px solid ${designTokens.colorBorder}`,
    },
    primary: {
      background: "rgba(99, 102, 241, 0.15)",
      color: designTokens.colorPrimary,
      border: `1px solid rgba(99, 102, 241, 0.3)`,
    },
    success: {
      background: "rgba(16, 185, 129, 0.15)",
      color: designTokens.colorSuccess,
      border: `1px solid rgba(16, 185, 129, 0.3)`,
    },
    warning: {
      background: "rgba(245, 158, 11, 0.15)",
      color: designTokens.colorWarning,
      border: `1px solid rgba(245, 158, 11, 0.3)`,
    },
    error: {
      background: "rgba(239, 68, 68, 0.15)",
      color: designTokens.colorError,
      border: `1px solid rgba(239, 68, 68, 0.3)`,
    },
    info: {
      background: "rgba(59, 130, 246, 0.15)",
      color: designTokens.colorInfo,
      border: `1px solid rgba(59, 130, 246, 0.3)`,
    },
  };

  if (dot) {
    return (
      <span
        className={`${pulse ? "ui-pulse" : ""} ${className}`}
        style={{
          display: "inline-block",
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: variants[variant].color,
          ...style,
        }}
      />
    );
  }

  return (
    <span
      className={`${pulse ? "ui-pulse" : ""} ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: designTokens.spacingXs,
        padding: `${designTokens.spacingXs}px ${designTokens.spacingSm}px`,
        fontSize: designTokens.fontSizeXs,
        fontWeight: 500,
        borderRadius: designTokens.radiusFull,
        ...variants[variant],
        ...style,
      }}
    >
      {children}
    </span>
  );
}



