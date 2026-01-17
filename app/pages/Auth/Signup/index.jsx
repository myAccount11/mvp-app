import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import { Button, DatePicker, Select, Typography, message, Row, Col } from "antd";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router";
import { useRegisterMutation } from "../../../features/auth/authApi";
import { useAppDispatch } from "../../../store/hooks";
import { setCredentials } from "../../../store/slices/authSlice";
import { UICard, UIContainer, UIInput, UIDivider } from "../../../components/UIKit";
import { useLocalizedPath } from "../../../i18n/hooks";
import { designTokens } from "../../../theme";

const schema = Yup.object({
  username: Yup.string()
    .matches(/^[a-zA-Z0-9_-]+$/, "Only letters, numbers, _ and -")
    .required("Username is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  dob: Yup.mixed().required("Date of birth is required"),
  gender: Yup.string().oneOf(["male", "female", "other"]).required("Gender is required"),
  bio: Yup.string().nullable(),
  password: Yup.string().min(8, "Min 8 characters").required("Password is required"),
  passwordRepeat: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please repeat password"),
});

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const FormField = ({ label, error, touched, children }) => (
  <div>
    <Typography.Text
      style={{
        display: "block",
        marginBottom: designTokens.spacingXs,
        fontSize: designTokens.fontSizeSm,
        fontWeight: 500,
      }}
    >
      {label}
    </Typography.Text>
    {children}
    {touched && error && (
      <Typography.Text type="danger" style={{ fontSize: designTokens.fontSizeXs }}>
        {error}
      </Typography.Text>
    )}
  </div>
);

export default function SignupPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { getLocalizedPath } = useLocalizedPath();
  const [register, { isLoading }] = useRegisterMutation();
  const [messageApi, contextHolder] = message.useMessage();

  return (
    <UIContainer size="md" centered style={{ paddingTop: designTokens.spacingXl, paddingBottom: designTokens.spacingXl }}>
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
          Create your account
        </Typography.Title>
        <Typography.Text type="secondary">
          Join us and start your journey
        </Typography.Text>
      </div>

      <UICard variant="glass" style={{ padding: designTokens.spacingLg }}>
        <Formik
          initialValues={{
            username: "",
            email: "",
            firstName: "",
            lastName: "",
            dob: null,
            gender: undefined,
            bio: "",
            password: "",
            passwordRepeat: "",
          }}
          validationSchema={schema}
          onSubmit={async (values) => {
            try {
              const payload = {
                device_name: "web",
                username: values.username,
                email: values.email,
                first_name: values.firstName,
                last_name: values.lastName,
                dob: values.dob?.format ? values.dob.format("YYYY-MM-DD") : values.dob,
                gender: values.gender,
                bio: values.bio || null,
                password: values.password,
                password_confirmation: values.passwordRepeat,
              };

              const res = await register(payload).unwrap();
              dispatch(setCredentials({ token: res.token, user: res.user }));
              messageApi.success("Account created!");
              navigate("/", { replace: true });
            } catch (err) {
              const msg =
                err?.data?.message ||
                (typeof err?.data === "string" ? err.data : "Signup failed");
              messageApi.error(msg);
            }
          }}
        >
          {({ values, errors, touched, handleChange, handleBlur, setFieldValue }) => (
            <Form>
              <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]}>
                {/* Username */}
                <Col xs={24} md={12}>
                  <FormField label="Username" error={errors.username} touched={touched.username}>
                    <UIInput
                      name="username"
                      value={values.username}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      prefix={<UserOutlined style={{ color: designTokens.colorTextTertiary }} />}
                      placeholder="username"
                      status={touched.username && errors.username ? "error" : undefined}
                      autoComplete="username"
                    />
                  </FormField>
                </Col>

                {/* Email */}
                <Col xs={24} md={12}>
                  <FormField label="Email" error={errors.email} touched={touched.email}>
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
                  </FormField>
                </Col>

                {/* First name */}
                <Col xs={24} md={12}>
                  <FormField label="First name" error={errors.firstName} touched={touched.firstName}>
                    <UIInput
                      name="firstName"
                      value={values.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="John"
                      status={touched.firstName && errors.firstName ? "error" : undefined}
                      autoComplete="given-name"
                    />
                  </FormField>
                </Col>

                {/* Last name */}
                <Col xs={24} md={12}>
                  <FormField label="Last name" error={errors.lastName} touched={touched.lastName}>
                    <UIInput
                      name="lastName"
                      value={values.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Doe"
                      status={touched.lastName && errors.lastName ? "error" : undefined}
                      autoComplete="family-name"
                    />
                  </FormField>
                </Col>

                {/* Date of birth */}
                <Col xs={24} md={12}>
                  <FormField label="Date of birth" error={errors.dob} touched={touched.dob}>
                    <DatePicker
                      size="large"
                      style={{ width: "100%" }}
                      value={values.dob}
                      onChange={(val) => setFieldValue("dob", val)}
                      status={touched.dob && errors.dob ? "error" : undefined}
                      placeholder="Select date"
                    />
                  </FormField>
                </Col>

                {/* Gender */}
                <Col xs={24} md={12}>
                  <FormField label="Gender" error={errors.gender} touched={touched.gender}>
                    <Select
                      size="large"
                      style={{ width: "100%" }}
                      value={values.gender}
                      onChange={(val) => setFieldValue("gender", val)}
                      options={genderOptions}
                      placeholder="Select gender"
                      status={touched.gender && errors.gender ? "error" : undefined}
                    />
                  </FormField>
                </Col>

                {/* Bio */}
                <Col xs={24}>
                  <FormField label="Bio (optional)">
                    <UIInput.TextArea
                      name="bio"
                      value={values.bio}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Tell us about yourself..."
                      autoSize={{ minRows: 3, maxRows: 5 }}
                    />
                  </FormField>
                </Col>

                {/* Password */}
                <Col xs={24} md={12}>
                  <FormField label="Password" error={errors.password} touched={touched.password}>
                    <UIInput.Password
                      name="password"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      prefix={<LockOutlined style={{ color: designTokens.colorTextTertiary }} />}
                      placeholder="••••••••"
                      status={touched.password && errors.password ? "error" : undefined}
                      autoComplete="new-password"
                    />
                  </FormField>
                </Col>

                {/* Repeat password */}
                <Col xs={24} md={12}>
                  <FormField label="Repeat password" error={errors.passwordRepeat} touched={touched.passwordRepeat}>
                    <UIInput.Password
                      name="passwordRepeat"
                      value={values.passwordRepeat}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      prefix={<LockOutlined style={{ color: designTokens.colorTextTertiary }} />}
                      placeholder="••••••••"
                      status={touched.passwordRepeat && errors.passwordRepeat ? "error" : undefined}
                      autoComplete="new-password"
                    />
                  </FormField>
                </Col>

                {/* Submit */}
                <Col xs={24}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={isLoading}
                    block
                    size="large"
                    style={{ marginTop: designTokens.spacingSm, height: 48 }}
                  >
                    Create account
                  </Button>
                </Col>

                <Col xs={24}>
                  <UIDivider>
                    <Typography.Text type="secondary" style={{ fontSize: designTokens.fontSizeXs }}>
                      OR
                    </Typography.Text>
                  </UIDivider>

                  <Typography.Paragraph style={{ margin: 0, textAlign: "center" }}>
                    Already have an account?{" "}
                    <Link to={getLocalizedPath("/login")} style={{ fontWeight: 500 }}>
                      Sign in
                    </Link>
                  </Typography.Paragraph>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </UICard>
    </UIContainer>
  );
}
