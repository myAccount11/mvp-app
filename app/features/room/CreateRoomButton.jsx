import { useState } from "react";
import { Button, Modal, Input, message } from "antd";
import { TeamOutlined, CopyOutlined } from "@ant-design/icons";
import { useCreateRoomMutation } from "../../store/api/roomsApi";
import { useTranslation } from "../../i18n/hooks";
import "./CreateRoomButton.css";

/**
 * Create Room button: creates a watch room and shows join URL with copy.
 * Requires auth (caller should hide when not authenticated).
 */
export function CreateRoomButton({
  mediaType,
  tmdbId,
  kinopoiskId = null,
  title = "",
  frontendBaseUrl,
  disabled,
  className,
}) {
  const { t } = useTranslation();
  const [createRoom, { isLoading }] = useCreateRoomMutation();
  const [joinUrl, setJoinUrl] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleCreate = async () => {
    if (!mediaType || !tmdbId) {
      message.warning(t("room.invalidMedia"));
      return;
    }
    try {
      const baseUrl =
        frontendBaseUrl ?? (typeof window !== "undefined" ? window.location.origin : "");
      const result = await createRoom({
        media_type: mediaType,
        tmdb_id: tmdbId,
        kinopoisk_id: kinopoiskId || undefined,
        title: title || undefined,
        frontend_base_url: baseUrl,
      }).unwrap();
      const url = result.join_url ?? null;
      setJoinUrl(url);
      setModalOpen(true);
    } catch (err) {
      const msg = err?.data?.message ?? err?.message ?? t("room.createFailed");
      message.error(msg);
    }
  };

  const handleCopy = () => {
    if (!joinUrl) return;
    navigator.clipboard.writeText(joinUrl).then(
      () => message.success(t("room.copied")),
      () => message.error(t("room.copyFailed"))
    );
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setJoinUrl(null);
  };

  return (
    <>
      <Button
        type="default"
        block
        size="large"
        icon={<TeamOutlined />}
        onClick={handleCreate}
        loading={isLoading}
        disabled={disabled}
        className={className}
      >
        {t("room.createRoom")}
      </Button>
      <Modal
        title={t("room.inviteTitle")}
        open={modalOpen}
        onCancel={handleCloseModal}
        footer={null}
        destroyOnClose
        className="create-room-modal"
      >
        <p className="create-room-modal-hint">{t("room.inviteHint")}</p>
        <Input.Group compact className="create-room-modal-input-wrap">
          <Input readOnly value={joinUrl ?? ""} className="create-room-modal-input" />
          <Button type="primary" icon={<CopyOutlined />} onClick={handleCopy}>
            {t("room.copyLink")}
          </Button>
        </Input.Group>
      </Modal>
    </>
  );
}
