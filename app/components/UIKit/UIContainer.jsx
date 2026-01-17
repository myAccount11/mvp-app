/**
 * UIContainer - Page content container with max-width and responsive padding
 * Default max-width: 1300px
 * 
 * @param {string} size - "sm" | "md" | "lg" | "xl" | "full"
 * @param {boolean} centered - Center content vertically (for auth pages etc.)
 */
export function UIContainer({
  size = "lg",
  centered = false,
  className = "",
  children,
}) {
  const sizeClasses = {
    sm: "ui-container-sm",
    md: "ui-container-md",
    lg: "ui-container-lg",
    xl: "ui-container-xl",
    full: "ui-container-full",
  };

  const containerClasses = [
    "ui-container",
    sizeClasses[size] || "ui-container-lg",
    centered && "ui-container-centered",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClasses}>
      {children}
    </div>
  );
}



