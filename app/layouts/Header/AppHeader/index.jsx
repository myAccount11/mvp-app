import { Layout, Button, Space, Dropdown, Segmented, Drawer } from "antd";
import { useState, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { UserOutlined, LogoutOutlined, SettingOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { useAppSelector } from "../../../store/hooks";
import { selectCurrentUser, selectIsAuthenticated } from "../../../store/slices/authSlice";
import { UIAvatar } from "../../../components/UIKit";
import { SearchInput } from "../../../components/SearchInput";
import { LanguageSwitcher } from "../../../components/LanguageSwitcher";
import { useLocalizedPath, useLocale, useTranslation } from "../../../i18n/hooks";
import "./appHeader.css";

const { Header } = Layout;

/**
 * Get current media type (movies or tv) from pathname (accounting for locale prefix)
 */
function useCurrentMediaType() {
  const { pathname } = useLocation();
  // Remove locale prefix for matching (e.g., /en/movies -> /movies, /ru/tv -> /tv)
  const pathWithoutLocale = pathname.replace(/^\/(en|ru)/, "") || pathname;
  return pathWithoutLocale.startsWith("/tv") || pathname.includes("/tv/") ? "tv" : "movies";
}

/**
 * Get current category from pathname (accounting for locale prefix)
 */
function useCurrentCategory() {
  const { pathname } = useLocation();
  // Remove locale prefix for matching
  const pathWithoutLocale = pathname.replace(/^\/(en|ru)/, "") || pathname;

  // More precise matching based on exact route paths
  if (pathWithoutLocale === "/filter") return "filter";
  if (pathWithoutLocale === "/movies/popular" || pathWithoutLocale === "/tv/popular") return "popular";
  if (pathWithoutLocale === "/movies/now-playing") return "now-playing";
  if (pathWithoutLocale === "/movies/upcoming") return "upcoming";
  if (pathWithoutLocale === "/movies/top-rated" || pathWithoutLocale === "/tv/top-rated") return "top-rated";
  if (pathWithoutLocale === "/tv/airing-today") return "airing-today";
  if (pathWithoutLocale === "/tv/on-the-air") return "on-the-air";
  return "popular";
}

export function AppHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectCurrentUser);
  const currentType = useCurrentMediaType();
  const currentCategory = useCurrentCategory();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getLocalizedPath } = useLocalizedPath();
  const locale = useLocale();
  const { t } = useTranslation();

  const userMenuItems = useMemo(
    () => [
      {
        key: "profile",
        icon: <UserOutlined />,
        label: <Link to={getLocalizedPath("/profile")}>{t("common.profile")}</Link>,
      },
      {
        key: "settings",
        icon: <SettingOutlined />,
        label: t("common.settings"),
        disabled: true,
      },
      { type: "divider" },
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: <Link to={getLocalizedPath("/profile")}>{t("common.signOut")}</Link>,
        danger: true,
      },
    ],
    [getLocalizedPath, t]
  );

  const displayName = user?.first_name || user?.name?.split(" ")[0] || user?.username;
  const initials = displayName
    ? displayName.slice(0, 2).toUpperCase()
    : "U";

  // Menu items based on type (movies or tv) - with localized route paths and translated labels
  const menuItems = currentType === "movies"
    ? [
        { key: "popular", label: t("navigation.popular"), path: "/movies/popular" },
        { key: "now-playing", label: t("navigation.nowPlaying"), path: "/movies/now-playing" },
        { key: "upcoming", label: t("navigation.upcoming"), path: "/movies/upcoming" },
        { key: "top-rated", label: t("navigation.topRated"), path: "/movies/top-rated" },
      ]
    : [
        { key: "popular", label: t("navigation.popular"), path: "/tv/popular" },
        { key: "airing-today", label: t("navigation.airingToday"), path: "/tv/airing-today" },
        { key: "on-the-air", label: t("navigation.onTheAir"), path: "/tv/on-the-air" },
        { key: "top-rated", label: t("navigation.topRated"), path: "/tv/top-rated" },
      ];

  const handleTypeSwitch = (value) => {
    if (value !== currentType) {
      // Map current category to new type's category
      const categoryRouteMap = {
        "movies": {
          "popular": "/movies/popular",
          "now-playing": "/movies/now-playing",
          "upcoming": "/movies/upcoming",
          "top-rated": "/movies/top-rated",
        },
        "tv": {
          "popular": "/tv/popular",
          "airing-today": "/tv/airing-today",
          "on-the-air": "/tv/on-the-air",
          "top-rated": "/tv/top-rated",
        },
      };

      // Map current category to equivalent in new type
      const categoryMapping = {
        "popular": "popular",
        "now-playing": "airing-today", // Map to airing today for TV
        "upcoming": "on-the-air", // Map to on the air for TV
        "top-rated": "top-rated",
        "airing-today": "now-playing", // Map back to now playing for movies
        "on-the-air": "upcoming", // Map back to upcoming for movies
      };

      const equivalentCategory = categoryMapping[currentCategory] || "popular";
      const basePath = categoryRouteMap[value][equivalentCategory] || categoryRouteMap[value]["popular"];
      const localizedPath = getLocalizedPath(basePath);
      navigate(localizedPath);
      // Close mobile menu after navigation
      setMobileMenuOpen(false);
    }
  };

  const handleMenuLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <Header className="app-header">
        {/* Logo */}
        <Link
          to={getLocalizedPath("/movies/popular")}
          className="header-logo-link"
        >
          <div className="header-logo-icon">
            {t("brand.logoLetter")}
          </div>
          <span className="header-logo-text header-desktop-only">
            {t("brand.name")}
          </span>
        </Link>

        {/* Desktop: Movies/TV Switcher and Navigation - Always show */}
        {/* Desktop: Movies/TV Switcher */}
        <Segmented
          value={currentType}
          onChange={handleTypeSwitch}
          options={[
            { label: t("media.movies"), value: "movies" },
            { label: t("media.tvSeries"), value: "tv" },
          ]}
          className="header-segmented header-desktop-only"
        />

        {/* Desktop: Navigation Menu */}
        <nav className="header-nav header-desktop-only">
          {menuItems.map((item) => (
            <Link
              key={item.key}
              to={getLocalizedPath(item.path)}
              className={`header-nav-button ${currentCategory === item.key ? "header-nav-button-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={getLocalizedPath("/filter")}
            className={`header-nav-button ${currentCategory === "filter" ? "header-nav-button-active" : ""}`}
          >
            {t("filter.filters")}
          </Link>
        </nav>

        {/* Right side */}
        <div className="header-right">
          {/* Language Switcher - Always show */}
          <LanguageSwitcher />

          {/* Search Input - Desktop only, mobile shows in drawer */}
          <div className="header-search-wrapper header-desktop-only">
            <SearchInput />
          </div>

          {/* Mobile: Burger Menu Button - Always show */}
          <Button
            type="text"
            icon={<MenuOutlined />}
            className="header-mobile-menu-button header-mobile-only"
            onClick={() => setMobileMenuOpen(true)}
          />

          {/* Desktop: User Menu or Auth Buttons */}
{/*          {isAuthenticated ? (
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              trigger={["click"]}
              className="header-desktop-only"
            >
              <div className="header-user-menu ui-hover-lift">
                <UIAvatar size={32} src={user?.avatar}>
                  {initials}
                </UIAvatar>
                <span className="header-username">
                  {displayName}
                </span>
              </div>
            </Dropdown>
          ) : (
            <Space size="small" className="header-auth-buttons header-desktop-only">
              <Link to={getLocalizedPath("/login")}>
                <Button type="text" className="header-auth-button">{t("common.signIn")}</Button>
              </Link>
              <Link to={getLocalizedPath("/signup")}>
                <Button type="primary" className="header-auth-button">{t("common.getStarted")}</Button>
              </Link>
            </Space>
          )}*/}
        </div>
      </Header>

      {/* Mobile Drawer Menu - Always show */}
      <Drawer
        title={
          <div className="mobile-drawer-header">
            <div className="mobile-drawer-logo">
              <div className="header-logo-icon">
                {t("brand.logoLetter")}
              </div>
              <span className="header-logo-text">
                {t("brand.name")}
              </span>
            </div>
          </div>
        }
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        className="mobile-menu-drawer"
        closeIcon={<CloseOutlined />}
        width={320}
      >
        <div className="mobile-menu-content">
          {/* Mobile: Search Input */}
          <div className="mobile-menu-section">
            <SearchInput />
          </div>

          {/* Mobile: Movies/TV Switcher */}
          <div className="mobile-menu-section">
            <div className="mobile-menu-label">{t("common.browse")}</div>
            <Segmented
              value={currentType}
              onChange={handleTypeSwitch}
              options={[
                { label: t("media.movies"), value: "movies" },
                { label: t("media.tvSeries"), value: "tv" },
              ]}
              block
              className="mobile-menu-segmented"
            />
          </div>

          {/* Mobile: Navigation Menu */}
          <div className="mobile-menu-section">
            <div className="mobile-menu-label">{t("common.categories")}</div>
            <nav className="mobile-menu-nav">
              {menuItems.map((item) => (
                <Link
                  key={item.key}
                  to={getLocalizedPath(item.path)}
                  onClick={handleMenuLinkClick}
                  className={`mobile-menu-item ${currentCategory === item.key ? "mobile-menu-item-active" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to={getLocalizedPath("/filter")}
                onClick={handleMenuLinkClick}
                className={`mobile-menu-item ${currentCategory === "filter" ? "mobile-menu-item-active" : ""}`}
              >
                {t("filter.filters")}
              </Link>
            </nav>
          </div>

          {/* Mobile: Auth Buttons (if not authenticated) */}
{/*          {!isAuthenticated && (
            <div className="mobile-menu-section">
              <div className="mobile-menu-label">{t("common.account")}</div>
              <Space direction="vertical" size="small" style={{ width: "100%" }}>
                <Link to={getLocalizedPath("/login")} onClick={handleMenuLinkClick}>
                  <Button type="default" block className="mobile-menu-action-button">
                    {t("common.signIn")}
                  </Button>
                </Link>
                <Link to={getLocalizedPath("/signup")} onClick={handleMenuLinkClick}>
                  <Button type="primary" block className="mobile-menu-action-button">
                    {t("common.getStarted")}
                  </Button>
                </Link>
              </Space>
            </div>
          )}*/}

          {/* Mobile: User Section - Only show when authenticated */}
{/*          {isAuthenticated && (
            <div className="mobile-menu-section mobile-menu-user-section">
              <div className="mobile-menu-label">{t("common.account")}</div>
              <div className="mobile-menu-user-info">
                <UIAvatar size={40} src={user?.avatar}>
                  {initials}
                </UIAvatar>
                <div className="mobile-menu-user-details">
                  <div className="mobile-menu-user-name">{displayName}</div>
                  <div className="mobile-menu-user-email">{user?.email || ""}</div>
                </div>
              </div>
              <div className="mobile-menu-user-actions">
                <Link to={getLocalizedPath("/profile")} onClick={handleMenuLinkClick}>
                  <Button type="text" icon={<UserOutlined />} block className="mobile-menu-action-button">
                    {t("common.profile")}
                  </Button>
                </Link>
                <Button type="text" icon={<SettingOutlined />} block disabled className="mobile-menu-action-button">
                  {t("common.settings")}
                </Button>
              </div>
            </div>
          )}*/}
        </div>
      </Drawer>
    </>
  );
}
