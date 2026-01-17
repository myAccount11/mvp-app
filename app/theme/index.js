import { theme as antdTheme } from "antd";

/**
 * MVP App Design System
 * 
 * A modern, sophisticated dark theme with glass-morphism effects,
 * subtle gradients, and polished micro-interactions.
 */

// ─────────────────────────────────────────────────────────────
// Design Tokens (CSS Variables exported for use outside AntD)
// ─────────────────────────────────────────────────────────────
export const designTokens = {
  // Brand colors
  colorPrimary: "#6366f1",       // Indigo
  colorPrimaryHover: "#818cf8",
  colorPrimaryActive: "#4f46e5",
  colorSecondary: "#8b5cf6",     // Violet
  colorAccent: "#06b6d4",        // Cyan
  
  // Semantic colors
  colorSuccess: "#10b981",
  colorWarning: "#f59e0b",
  colorError: "#ef4444",
  colorInfo: "#3b82f6",
  
  // Neutrals (sophisticated gray scale)
  colorBgBase: "#09090b",        // Zinc 950
  colorBgElevated: "#18181b",    // Zinc 900
  colorBgContainer: "#27272a",   // Zinc 800
  colorBgSpotlight: "#3f3f46",   // Zinc 700
  colorBorder: "#3f3f46",
  colorBorderSecondary: "#27272a",
  
  // Text
  colorText: "#fafafa",
  colorTextSecondary: "#a1a1aa",
  colorTextTertiary: "#71717a",
  colorTextDisabled: "#52525b",
  
  // Effects
  colorGlass: "rgba(255, 255, 255, 0.03)",
  colorGlassBorder: "rgba(255, 255, 255, 0.08)",
  colorGlow: "rgba(99, 102, 241, 0.15)",
  
  // Gradients
  gradientPrimary: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
  gradientAccent: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
  gradientSurface: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)",
  
  // Shadows
  shadowSm: "0 1px 2px rgba(0, 0, 0, 0.3)",
  shadowMd: "0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.3)",
  shadowLg: "0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -4px rgba(0, 0, 0, 0.4)",
  shadowXl: "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.4)",
  shadowGlow: "0 0 20px rgba(99, 102, 241, 0.3)",
  
  // Radii
  radiusSm: 6,
  radiusMd: 10,
  radiusLg: 16,
  radiusXl: 24,
  radiusFull: 9999,
  
  // Spacing
  spacingXs: 4,
  spacingSm: 8,
  spacingMd: 16,
  spacingLg: 24,
  spacingXl: 32,
  spacing2xl: 48,
  
  // Typography
  fontFamily: '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontSizeXs: 12,
  fontSizeSm: 14,
  fontSizeMd: 16,
  fontSizeLg: 18,
  fontSizeXl: 20,
  fontSize2xl: 24,
  fontSize3xl: 30,
  fontSize4xl: 36,
  
  // Animation
  motionDurationFast: "150ms",
  motionDurationMd: "250ms",
  motionDurationSlow: "350ms",
  motionEaseOut: "cubic-bezier(0.33, 1, 0.68, 1)",
  motionEaseInOut: "cubic-bezier(0.65, 0, 0.35, 1)",
};

// ─────────────────────────────────────────────────────────────
// AntD Theme Configuration
// ─────────────────────────────────────────────────────────────
export const appTheme = {
  mode: "dark",
  
  token: {
    // Colors
    colorPrimary: designTokens.colorPrimary,
    colorInfo: designTokens.colorInfo,
    colorSuccess: designTokens.colorSuccess,
    colorWarning: designTokens.colorWarning,
    colorError: designTokens.colorError,
    colorLink: designTokens.colorPrimary,
    colorLinkHover: designTokens.colorPrimaryHover,
    colorLinkActive: designTokens.colorPrimaryActive,
    
    // Backgrounds
    colorBgBase: designTokens.colorBgBase,
    colorBgContainer: designTokens.colorBgElevated,
    colorBgElevated: designTokens.colorBgContainer,
    colorBgLayout: designTokens.colorBgBase,
    colorBgSpotlight: designTokens.colorBgSpotlight,
    
    // Borders
    colorBorder: designTokens.colorBorder,
    colorBorderSecondary: designTokens.colorBorderSecondary,
    
    // Text
    colorText: designTokens.colorText,
    colorTextSecondary: designTokens.colorTextSecondary,
    colorTextTertiary: designTokens.colorTextTertiary,
    colorTextDisabled: designTokens.colorTextDisabled,
    
    // Layout
    borderRadius: designTokens.radiusMd,
    borderRadiusLG: designTokens.radiusLg,
    borderRadiusSM: designTokens.radiusSm,
    
    // Typography
    fontFamily: designTokens.fontFamily,
    fontSize: designTokens.fontSizeSm,
    
    // Motion
    motionDurationFast: designTokens.motionDurationFast,
    motionDurationMid: designTokens.motionDurationMd,
    motionDurationSlow: designTokens.motionDurationSlow,
    motionEaseOut: designTokens.motionEaseOut,
    motionEaseInOut: designTokens.motionEaseInOut,
    
    // Shadows
    boxShadow: designTokens.shadowMd,
    boxShadowSecondary: designTokens.shadowLg,
  },
  
  components: {
    Layout: {
      headerBg: designTokens.colorBgElevated,
      bodyBg: designTokens.colorBgBase,
      siderBg: designTokens.colorBgElevated,
    },
    Menu: {
      darkItemBg: "transparent",
      darkSubMenuItemBg: designTokens.colorBgElevated,
      darkPopupBg: designTokens.colorBgElevated,
      darkItemHoverBg: "rgba(255, 255, 255, 0.06)",
      darkItemSelectedBg: "rgba(99, 102, 241, 0.15)",
      darkItemColor: designTokens.colorTextSecondary,
      darkItemHoverColor: designTokens.colorText,
      darkItemSelectedColor: designTokens.colorText,
      itemBorderRadius: designTokens.radiusSm,
    },
    Card: {
      colorBgContainer: designTokens.colorBgElevated,
      colorBorderSecondary: designTokens.colorBorderSecondary,
      paddingLG: designTokens.spacingLg,
    },
    Button: {
      primaryShadow: "none",
      defaultShadow: "none",
      dangerShadow: "none",
      borderRadiusLG: designTokens.radiusMd,
      paddingInlineLG: designTokens.spacingLg,
      controlHeightLG: 48,
    },
    Input: {
      colorBgContainer: designTokens.colorBgContainer,
      colorBorder: designTokens.colorBorderSecondary,
      hoverBorderColor: designTokens.colorBorder,
      activeBorderColor: designTokens.colorPrimary,
      activeShadow: `0 0 0 2px ${designTokens.colorGlow}`,
      paddingInlineLG: designTokens.spacingMd,
      controlHeightLG: 48,
    },
    Select: {
      colorBgContainer: designTokens.colorBgContainer,
      colorBorder: designTokens.colorBorderSecondary,
      controlHeightLG: 48,
    },
    DatePicker: {
      colorBgContainer: designTokens.colorBgContainer,
      colorBorder: designTokens.colorBorderSecondary,
      controlHeightLG: 48,
    },
    Modal: {
      contentBg: designTokens.colorBgElevated,
      headerBg: designTokens.colorBgElevated,
    },
    Drawer: {
      colorBgElevated: designTokens.colorBgElevated,
      colorBgContainer: designTokens.colorBgBase,
      colorText: designTokens.colorText,
      colorTextSecondary: designTokens.colorTextSecondary,
      colorBorderSecondary: designTokens.colorBorderSecondary,
      padding: designTokens.spacingLg,
    },
    Table: {
      colorBgContainer: designTokens.colorBgElevated,
      headerBg: designTokens.colorBgContainer,
    },
    Tooltip: {
      colorBgSpotlight: designTokens.colorBgContainer,
    },
    Dropdown: {
      colorBgElevated: designTokens.colorBgElevated,
    },
    Descriptions: {
      colorSplit: designTokens.colorBorderSecondary,
    },
    Avatar: {
      colorBgBase: designTokens.colorBgContainer,
    },
  },
};

export function getAntdThemeConfig() {
  return {
    algorithm: appTheme.mode === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: appTheme.token,
    components: appTheme.components,
  };
}
