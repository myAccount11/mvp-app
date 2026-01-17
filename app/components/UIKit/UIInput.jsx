import { Input } from "antd";
import { forwardRef } from "react";

/**
 * UIInput - Enhanced input with focus glow effect
 * 
 * Wraps AntD Input with custom styling
 */
export const UIInput = forwardRef(function UIInput(
  { className = "", style, ...props },
  ref
) {
  return (
    <Input
      ref={ref}
      className={`ui-input-glow ${className}`}
      size="large"
      style={{
        ...style,
      }}
      {...props}
    />
  );
});

// Password variant
UIInput.Password = forwardRef(function UIInputPassword(
  { className = "", style, ...props },
  ref
) {
  return (
    <Input.Password
      ref={ref}
      className={`ui-input-glow ${className}`}
      size="large"
      style={{
        ...style,
      }}
      {...props}
    />
  );
});

// TextArea variant
UIInput.TextArea = forwardRef(function UIInputTextArea(
  { className = "", style, ...props },
  ref
) {
  return (
    <Input.TextArea
      ref={ref}
      className={`ui-input-glow ${className}`}
      style={{
        ...style,
      }}
      {...props}
    />
  );
});



