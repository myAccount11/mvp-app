import { Button } from "antd";

/**
 * UIButton - Enhanced button component with gradient and glow variants
 * 
 * @param {string} variant - "default" | "gradient" | "ghost" | "outline"
 * @param {boolean} glow - Add glow effect on hover
 */
export function UIButton({
  variant = "default",
  glow = false,
  className = "",
  style,
  children,
  ...props
}) {
  const isGradient = variant === "gradient";
  const isGhost = variant === "ghost";
  const isOutline = variant === "outline";

  const combinedClassName = [
    isGradient && "ui-btn-gradient",
    glow && "ui-glow",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Map variant to AntD type
  let type = props.type;
  if (isGradient) type = "primary";
  if (isGhost) type = "text";
  if (isOutline) type = "default";

  return (
    <Button
      className={combinedClassName}
      type={type}
      style={{
        fontWeight: 500,
        ...style,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}



