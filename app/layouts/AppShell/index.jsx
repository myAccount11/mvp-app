import { ConfigProvider, Layout } from "antd";
import { Outlet } from "react-router";
import { AppHeader } from "../Header/AppHeader/index.jsx";
import { getAntdThemeConfig } from "../../theme/index.js";
import { Provider } from "react-redux";
import { store } from "../../store/store";
import { AuthBootstrap } from "../../features/auth/AuthBootstrap";
import { LanguageChangeRefetcher } from "../../features/i18n/LanguageChangeRefetcher";
import { UIContainer } from "../../components/UIKit";
import "../../i18n/config"; // Initialize i18n
import "./appShell.css";

const { Content } = Layout;

export function AppShell() {
  return (
    <Provider store={store}>
      <ConfigProvider theme={getAntdThemeConfig()}>
        <LanguageChangeRefetcher />
        <AuthBootstrap />
        <Layout className="app-layout">
          <AppHeader />
          <Content className="app-content">
            <UIContainer>
              <Outlet />
            </UIContainer>
          </Content>
        </Layout>
      </ConfigProvider>
    </Provider>
  );
}


