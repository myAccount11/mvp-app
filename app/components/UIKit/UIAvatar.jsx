import { Avatar } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { designTokens } from "../../theme";

/**
 * UIAvatar - Enhanced avatar with gradient ring option
 * 
 * @param {boolean} ring - Add gradient ring around avatar
 * @param {string} ringColor - Custom ring gradient (CSS)
 */
export function UIAvatar({
  ring = false,
  ringColor,
  size = 48,
  src,
  icon,
  style,
  className = "",
  children,
  ...props
}) {
  const avatarContent = (
    <Avatar
      size={ring ? size - 6 : size}
      src={src}
      icon={icon || (!src && !children && <UserOutlined />)}
      style={{
        backgroundColor: designTokens.colorBgContainer,
        color: designTokens.colorTextSecondary,
        ...(!ring && style),
      }}
      className={!ring ? className : ""}
      {...props}
    >
      {children}
    </Avatar>
  );

  if (ring) {
    return (
      <div
        className={`ui-avatar-ring ${className}`}
        style={{
          display: "inline-flex",
          background: ringColor || designTokens.gradientPrimary,
          borderRadius: designTokens.radiusFull,
          ...style,
        }}
      >
        {avatarContent}
      </div>
    );
  }

  return avatarContent;
}

// Avatar group
UIAvatar.Group = Avatar.Group;



