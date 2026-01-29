import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Typography, message } from "antd";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router";
import { useLoginMutation } from "../../../features/auth/authApi";
import { useAppDispatch } from "../../../store/hooks";
import { setCredentials } from "../../../store/slices/authSlice";
import { UICard, UIContainer, UIInput, UIDivider } from "../../../components/UIKit";
import { useLocalizedPath, useTranslation } from "../../../i18n/hooks";
import { designTokens } from "../../../theme";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { getLocalizedPath } = useLocalizedPath();
  const { t } = useTranslation();
  
  const schema = Yup.object({
    email: Yup.string().email(t("auth.validation.invalidEmail")).required(t("auth.validation.emailRequired")),
    password: Yup.string().required(t("auth.validation.passwordRequired")),
  });
  const [login, { isLoading }] = useLoginMutation();
  const [messageApi, contextHolder] = message.useMessage();

  return (
    <UIContainer size="sm" centered>
      {contextHolder}
      
      {/* Logo/Brand */}
      <div style={{ textAlign: "center", marginBottom: designTokens.spacingXl }}>
        <div
          style={{
            width: 64,
            height: 64,
            margin: "0 auto",
            marginBottom: designTokens.spacingMd,
            background: designTokens.gradientPrimary,
            borderRadius: designTokens.radiusLg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 700,
            color: "white",
            boxShadow: designTokens.shadowGlow,
          }}
        >
          M
        </div>
        <Typography.Title level={2} style={{ margin: 0, marginBottom: 4 }}>
          {t("auth.welcomeBack")}
        </Typography.Title>
        <Typography.Text type="secondary">
          {t("auth.signInToContinue")}
        </Typography.Text>
      </div>

      <UICard variant="glass" style={{ padding: designTokens.spacingLg }}>
        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={schema}
          onSubmit={async (values) => {
            try {
              const res = await login(values).unwrap();
              dispatch(setCredentials({ token: res.token, user: res.user }));
              messageApi.success(t("auth.welcomeBackExclamation"));
              navigate("/", { replace: true });
            } catch (err) {
              const msg = err?.data?.message || t("auth.loginFailed");
              messageApi.error(msg);
            }
          }}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <div style={{ display: "flex", flexDirection: "column", gap: designTokens.spacingMd }}>
                {/* Email */}
                <div>
                  <Typography.Text
                    style={{
                      display: "block",
                      marginBottom: designTokens.spacingXs,
                      fontSize: designTokens.fontSizeSm,
                      fontWeight: 500,
                    }}
                  >
                    {t("auth.email")}
                  </Typography.Text>
                  <UIInput
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    prefix={<MailOutlined style={{ color: designTokens.colorTextTertiary }} />}
                    placeholder={t("auth.emailPlaceholder")}
                    status={touched.email && errors.email ? "error" : undefined}
                    autoComplete="email"
                  />
                  {touched.email && errors.email && (
                    <Typography.Text type="danger" style={{ fontSize: designTokens.fontSizeXs }}>
                      {errors.email}
                    </Typography.Text>
                  )}
                </div>

                {/* Password */}
                <div>
                  <Typography.Text
                    style={{
                      display: "block",
                      marginBottom: designTokens.spacingXs,
                      fontSize: designTokens.fontSizeSm,
                      fontWeight: 500,
                    }}
                  >
                    {t("auth.password")}
                  </Typography.Text>
                  <UIInput.Password
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    prefix={<LockOutlined style={{ color: designTokens.colorTextTertiary }} />}
                    placeholder={t("auth.passwordPlaceholder")}
                    status={touched.password && errors.password ? "error" : undefined}
                    autoComplete="current-password"
                  />
                  {touched.password && errors.password && (
                    <Typography.Text type="danger" style={{ fontSize: designTokens.fontSizeXs }}>
                      {errors.password}
                    </Typography.Text>
                  )}
                </div>

                {/* Submit */}
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isLoading}
                  block
                  size="large"
                  style={{ marginTop: designTokens.spacingSm, height: 48 }}
                >
                  {t("common.signIn")}
                </Button>

                <UIDivider>
                  <Typography.Text type="secondary" style={{ fontSize: designTokens.fontSizeXs }}>
                    {t("common.or")}
                  </Typography.Text>
                </UIDivider>

                <Typography.Paragraph style={{ margin: 0, textAlign: "center" }}>
                  {t("auth.dontHaveAccount") + " "}
                  <Link to={getLocalizedPath("/signup")} style={{ fontWeight: 500 }}>
                    {t("auth.createOne")}
                  </Link>
                </Typography.Paragraph>
              </div>
            </Form>
          )}
        </Formik>
      </UICard>
    </UIContainer>
  );
}
