import { Spin, Typography } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { designTokens } from "../../theme";

/**
 * UILoading - Beautiful loading state component
 * 
 * @param {string} size - "sm" | "md" | "lg"
 * @param {string} text - Optional loading text
 * @param {boolean} fullscreen - Cover full viewport
 */
export function UILoading({
  size = "md",
  text,
  fullscreen = false,
  style,
}) {
  const sizes = {
    sm: 24,
    md: 36,
    lg: 48,
  };

  const content = (
    <div
      className="ui-fade-in"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: designTokens.spacingMd,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            width: sizes[size] * 1.5,
            height: sizes[size] * 1.5,
            background: designTokens.gradientPrimary,
            borderRadius: "50%",
            filter: "blur(20px)",
            opacity: 0.3,
          }}
        />
        <Spin
          indicator={
            <LoadingOutlined
              style={{
                fontSize: sizes[size],
                color: designTokens.colorPrimary,
              }}
              spin
            />
          }
        />
      </div>
      {text && (
        <Typography.Text
          type="secondary"
          style={{ fontSize: designTokens.fontSizeSm }}
        >
          {text}
        </Typography.Text>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(9, 9, 11, 0.8)",
          backdropFilter: "blur(4px)",
          zIndex: 9999,
        }}
      >
        {content}
      </div>
    );
  }

  return content;
}

// Inline spinner for buttons etc.
UILoading.Inline = function UILoadingInline({ size = 16 }) {
  return (
    <LoadingOutlined
      style={{
        fontSize: size,
        color: "currentColor",
      }}
      spin
    />
  );
};



