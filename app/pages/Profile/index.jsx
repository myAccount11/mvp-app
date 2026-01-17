import {
  LogoutOutlined,
  MailOutlined,
  CalendarOutlined,
  UserOutlined,
  EditOutlined,
  SettingOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { Button, Typography, Descriptions, Space, message, Row, Col, Modal } from "antd";
import { useNavigate } from "react-router";
import { useState } from "react";
import { useLogoutMutation, useDeleteAccountMutation } from "../../features/auth/authApi";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout, selectCurrentUser } from "../../store/slices/authSlice";
import {
  UICard,
  UIContainer,
  UIPageHeader,
  UIAvatar,
  UIBadge,
  UIDivider,
} from "../../components/UIKit";
import { designTokens } from "../../theme";

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectCurrentUser);
  const [logoutApi, { isLoading: isLoggingOut }] = useLogoutMutation();
  const [deleteAccountApi, { isLoading: isDeleting }] = useDeleteAccountMutation();
  const [messageApi, contextHolder] = message.useMessage();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch {
      // ignore – server might reject if token already invalid
    }
    dispatch(logout());
    messageApi.success("Logged out");
    navigate("/login", { replace: true });
  };

  const handleDeleteAccount = async () => {
    try {
      await deleteAccountApi().unwrap();
      dispatch(logout());
      messageApi.success("Your account has been deleted");
      navigate("/login", { replace: true });
    } catch (err) {
      const msg = err?.data?.message || "Failed to delete account";
      messageApi.error(msg);
    } finally {
      setDeleteModalOpen(false);
    }
  };

  const showDeleteModal = () => {
    setDeleteModalOpen(true);
  };

  const displayName = user?.first_name && user?.last_name
    ? `${user.first_name} ${user.last_name}`
    : user?.name || user?.username || "User";

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <UIContainer size="lg">
      {contextHolder}

      <Modal
        title={
          <Space>
            <ExclamationCircleOutlined style={{ color: designTokens.colorError }} />
            <span>Delete Account</span>
          </Space>
        }
        open={deleteModalOpen}
        onOk={handleDeleteAccount}
        onCancel={() => setDeleteModalOpen(false)}
        okText="Yes, Delete Account"
        cancelText="Cancel"
        okType="danger"
        okButtonProps={{
          loading: isDeleting,
          icon: <DeleteOutlined />,
        }}
        width={520}
        centered
        maskClosable={false}
        closable={!isDeleting}
      >
        <div>
          <Typography.Paragraph>
            Are you sure you want to delete your account? This action cannot be undone.
          </Typography.Paragraph>
          <Typography.Text type="danger" strong>
            All your data will be permanently deleted, including:
          </Typography.Text>
          <ul style={{ marginTop: designTokens.spacingXs, marginBottom: 0 }}>
            <li>Your profile information</li>
            <li>All your tasks and activities</li>
            <li>Your account settings</li>
          </ul>
        </div>
      </Modal>

      <UIPageHeader
        title="Profile"
        subtitle="Manage your account settings and preferences"
        extra={
          <Space>
            <Button icon={<SettingOutlined />}>Settings</Button>
            <Button icon={<EditOutlined />}>Edit Profile</Button>
          </Space>
        }
      />

      <Row gutter={[designTokens.spacingLg, designTokens.spacingLg]}>
        {/* Profile Card */}
        <Col xs={24} lg={8}>
          <UICard variant="gradient-border">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: `${designTokens.spacingMd}px 0`,
              }}
            >
              <UIAvatar
                ring
                size={96}
                src={user?.avatar}
                style={{ marginBottom: designTokens.spacingMd }}
              >
                {initials}
              </UIAvatar>

              <Typography.Title level={4} style={{ margin: 0, marginBottom: 4 }}>
                {displayName}
              </Typography.Title>

              <Typography.Text type="secondary" style={{ marginBottom: designTokens.spacingSm }}>
                @{user?.username || "username"}
              </Typography.Text>

              <UIBadge variant="success">
                <span style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: designTokens.colorSuccess,
                  marginRight: 4,
                }} />
                Active
              </UIBadge>

              {user?.bio && (
                <>
                  <UIDivider gradient size="sm" />
                  <Typography.Paragraph
                    type="secondary"
                    style={{ margin: 0, fontSize: designTokens.fontSizeSm }}
                  >
                    {user.bio}
                  </Typography.Paragraph>
                </>
              )}
            </div>
          </UICard>
        </Col>

        {/* Account Details */}
        <Col xs={24} lg={16}>
          <UICard variant="elevated">
            <Typography.Title level={5} style={{ marginTop: 0, marginBottom: designTokens.spacingMd }}>
              Account Information
            </Typography.Title>

            <Descriptions
              column={{ xs: 1, sm: 2 }}
              labelStyle={{
                color: designTokens.colorTextTertiary,
                fontSize: designTokens.fontSizeSm,
              }}
              contentStyle={{
                color: designTokens.colorText,
              }}
            >
              <Descriptions.Item
                label={
                  <Space>
                    <UserOutlined />
                    <span>Full Name</span>
                  </Space>
                }
              >
                {displayName}
              </Descriptions.Item>

              <Descriptions.Item
                label={
                  <Space>
                    <MailOutlined />
                    <span>Email</span>
                  </Space>
                }
              >
                {user?.email || "—"}
              </Descriptions.Item>

              <Descriptions.Item label="Username">
                @{user?.username || "—"}
              </Descriptions.Item>

              <Descriptions.Item label="Gender">
                {user?.gender
                  ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1)
                  : "—"}
              </Descriptions.Item>

              <Descriptions.Item
                label={
                  <Space>
                    <CalendarOutlined />
                    <span>Date of Birth</span>
                  </Space>
                }
              >
                {user?.dob || "—"}
              </Descriptions.Item>
            </Descriptions>
          </UICard>

          {/* Danger Zone */}
          <UICard
            style={{
              marginTop: designTokens.spacingLg,
              border: `1px solid rgba(239, 68, 68, 0.3)`,
            }}
          >
            <Typography.Title
              level={5}
              style={{
                marginTop: 0,
                marginBottom: designTokens.spacingXs,
                color: designTokens.colorError,
              }}
            >
              Danger Zone
            </Typography.Title>

            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              <div>
                <Typography.Paragraph type="secondary" style={{ marginBottom: designTokens.spacingXs }}>
                  Sign out of your account. You can sign back in anytime.
                </Typography.Paragraph>
                <Button
                  danger
                  icon={<LogoutOutlined />}
                  loading={isLoggingOut}
                  onClick={handleLogout}
                >
                  Sign out
                </Button>
              </div>

              <UIDivider gradient size="xs" />

              <div>
                <Typography.Paragraph type="secondary" style={{ marginBottom: designTokens.spacingXs }}>
                  Permanently delete your account and all associated data. This action cannot be undone.
                </Typography.Paragraph>
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  loading={isDeleting}
                  onClick={showDeleteModal}
                  style={{
                    background: "rgba(239, 68, 68, 0.1)",
                    borderColor: designTokens.colorError,
                  }}
                >
                  Delete Account
                </Button>
              </div>
            </Space>
          </UICard>
        </Col>
      </Row>
    </UIContainer>
  );
}
