import { useEffect } from "react";
import { useParams, Link } from "react-router";
import { Typography, Spin, Alert, Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { useGetRoomByCodeQuery } from "../../store/api/roomsApi";
import { SyncedPlayer } from "./components/SyncedPlayer";
import "./watchRoom.css";

const { Title, Text } = Typography;

export default function WatchRoomPage() {
  const { code, locale } = useParams();
  const { t } = useTranslation();
  const homePath = locale ? `/${locale}` : "/";
  const { data, isLoading, error } = useGetRoomByCodeQuery(code, {
    skip: !code,
  });

  useEffect(() => {
    document.body.classList.add("watch-room-page-active");
    return () => document.body.classList.remove("watch-room-page-active");
  }, []);

  if (!code) {
    return (
      <div className="watch-room">
        <Alert type="warning" message="Missing room code" />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="watch-room watch-room--loading">
        <Spin size="large" />
      </div>
    );
  }

  if (error || !data?.room) {
    return (
      <div className="watch-room">
        <Alert type="error" message={t("room.roomNotFound")} />
        <Link to={homePath}>
          <Button type="link" icon={<ArrowLeftOutlined />}>
            {t("room.goHome")}
          </Button>
        </Link>
      </div>
    );
  }

  const room = data.room;

  return (
    <div className="watch-room">
      <header className="watch-room-header">
        <Link to={homePath} className="watch-room-back">
          <ArrowLeftOutlined /> {t("room.back")}
        </Link>
        <div className="watch-room-title-wrap">
          <Title level={4} className="watch-room-title">
            {room.title || (room.media_type === "tv" ? "TV Series" : "Movie")}
          </Title>
          <Text type="secondary" className="watch-room-code">
            {t("room.roomCode", { code: room.code })}
          </Text>
        </div>
      </header>

      <main className="watch-room-main">
        <SyncedPlayer
          roomCode={room.code}
          kinopoiskId={room.kinopoisk_id}
          title={room.title}
        />
      </main>
    </div>
  );
}
