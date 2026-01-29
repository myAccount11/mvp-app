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
import { useTranslation } from "../../i18n/hooks";

export default function ProfilePage() {
  const { t } = useTranslation();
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
    messageApi.success(t("profile.loggedOut"));
    navigate("/login", { replace: true });
  };

  const handleDeleteAccount = async () => {
    try {
      await deleteAccountApi().unwrap();
      dispatch(logout());
      messageApi.success(t("profile.accountDeleted"));
      navigate("/login", { replace: true });
    } catch (err) {
      const msg = err?.data?.message || t("profile.deleteAccountFailed");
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
    : user?.name || user?.username || t("profile.user");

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
            <span>{t("profile.deleteAccount")}</span>
          </Space>
        }
        open={deleteModalOpen}
        onOk={handleDeleteAccount}
        onCancel={() => setDeleteModalOpen(false)}
        okText={t("profile.deleteAccountConfirm")}
        cancelText={t("common.cancel")}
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
            {t("profile.deleteAccountWarning")}
          </Typography.Paragraph>
          <Typography.Text type="danger" strong>
            {t("profile.deleteAccountDetails")}
          </Typography.Text>
          <ul style={{ marginTop: designTokens.spacingXs, marginBottom: 0 }}>
            <li>{t("profile.deleteAccountItem1")}</li>
            <li>{t("profile.deleteAccountItem2")}</li>
            <li>{t("profile.deleteAccountItem3")}</li>
          </ul>
        </div>
      </Modal>

      <UIPageHeader
        title={t("profile.profile")}
        subtitle={t("profile.manageAccount")}
        extra={
          <Space>
            <Button icon={<SettingOutlined />}>{t("profile.settings")}</Button>
            <Button icon={<EditOutlined />}>{t("profile.editProfile")}</Button>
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
                @{user?.username || t("profile.atUsername")}
              </Typography.Text>

              <UIBadge variant="success">
                <span style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: designTokens.colorSuccess,
                  marginRight: 4,
                }} />
                {t("common.active")}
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
              {t("profile.accountInformation")}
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
                    <span>{t("profile.fullName")}</span>
                  </Space>
                }
              >
                {displayName}
              </Descriptions.Item>

              <Descriptions.Item
                label={
                  <Space>
                    <MailOutlined />
                    <span>{t("profile.email")}</span>
                  </Space>
                }
              >
                {user?.email || t("common.na")}
              </Descriptions.Item>

              <Descriptions.Item label={t("profile.username")}>
                @{user?.username || t("common.na")}
              </Descriptions.Item>

              <Descriptions.Item label={t("profile.gender")}>
                {user?.gender
                  ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1)
                  : t("common.na")}
              </Descriptions.Item>

              <Descriptions.Item
                label={
                  <Space>
                    <CalendarOutlined />
                    <span>{t("profile.dateOfBirth")}</span>
                  </Space>
                }
              >
                {user?.dob || t("common.na")}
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
              {t("profile.dangerZone")}
            </Typography.Title>

            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              <div>
                <Typography.Paragraph type="secondary" style={{ marginBottom: designTokens.spacingXs }}>
                  {t("profile.signOutDescription")}
                </Typography.Paragraph>
                <Button
                  danger
                  icon={<LogoutOutlined />}
                  loading={isLoggingOut}
                  onClick={handleLogout}
                >
                  {t("profile.signOut")}
                </Button>
              </div>

              <UIDivider gradient size="xs" />

              <div>
                <Typography.Paragraph type="secondary" style={{ marginBottom: designTokens.spacingXs }}>
                  {t("profile.deleteAccountDescription")}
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
                  {t("profile.deleteAccount")}
                </Button>
              </div>
            </Space>
          </UICard>
        </Col>
      </Row>
    </UIContainer>
  );
}
