import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Typography, message } from "antd";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router";
import { useLoginMutation } from "../../../features/auth/authApi";
import { useAppDispatch } from "../../../store/hooks";
import { setCredentials } from "../../../store/slices/authSlice";
import { UICard, UIContainer, UIInput, UIDivider } from "../../../components/UIKit";
import { useLocalizedPath } from "../../../i18n/hooks";
import { designTokens } from "../../../theme";

const schema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { getLocalizedPath } = useLocalizedPath();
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
          Welcome back
        </Typography.Title>
        <Typography.Text type="secondary">
          Sign in to continue to your account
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
              messageApi.success("Welcome back!");
              navigate("/", { replace: true });
            } catch (err) {
              const msg = err?.data?.message || "Login failed";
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
                    Email
                  </Typography.Text>
                  <UIInput
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    prefix={<MailOutlined style={{ color: designTokens.colorTextTertiary }} />}
                    placeholder="you@example.com"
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
                    Password
                  </Typography.Text>
                  <UIInput.Password
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    prefix={<LockOutlined style={{ color: designTokens.colorTextTertiary }} />}
                    placeholder="••••••••"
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
                  Sign in
                </Button>

                <UIDivider>
                  <Typography.Text type="secondary" style={{ fontSize: designTokens.fontSizeXs }}>
                    OR
                  </Typography.Text>
                </UIDivider>

                <Typography.Paragraph style={{ margin: 0, textAlign: "center" }}>
                  Don&apos;t have an account?{" "}
                  <Link to={getLocalizedPath("/signup")} style={{ fontWeight: 500 }}>
                    Create one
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
