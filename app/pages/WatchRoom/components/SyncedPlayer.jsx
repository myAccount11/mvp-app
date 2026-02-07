import { useEffect, useRef, useCallback } from "react";
import { message } from "antd";
import { useTranslation } from "react-i18next";
import ReactPlayer from "react-player";
import { roomService } from "../../../services/api/roomService";
import { subscribeRoomSync } from "../../../services/echo/echoClient";
import "./SyncedPlayer.css";

const ROOM_VIDEO_URL =
  "https://uranium.z.superdupercdn.com/movies/99c1fc645d13c5eebbc0c466fd19e797b8a21a9e/7a01084de1bf427f51a188872fedc8b9:2026020803/1080.mp4:hls:manifest.m3u8";

/**
 * Get the actual video element from ReactPlayer ref.
 * ReactPlayer 3.x html player: ref is the native <video> element.
 */
function getVideoEl(player) {
  if (!player) return null;
  if (typeof player.play === "function" && typeof player.pause === "function") {
    return player;
  }
  const internal = player.getInternalPlayer?.();
  return internal && typeof internal.play === "function" ? internal : null;
}

function applySyncToPlayer(player, ev, payload) {
  const video = getVideoEl(player);
  if (!video) return;
  if (ev === "seek" && payload?.seconds != null) {
    const sec = Number(payload.seconds);
    const wasPlaying = payload.playing === true;
    try {
      if (typeof player.seekTo === "function") {
        player.seekTo(sec, "seconds");
      } else {
        video.currentTime = sec;
      }
      if (wasPlaying) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    } catch (e) {
      console.warn("[SyncedPlayer] seek failed", e);
    }
    return;
  }
  if (ev === "play") {
    video.play().catch(() => {});
  } else if (ev === "pause") {
    video.pause();
  }
}

/**
 * Synced player: all play/pause/seek from the player controls are broadcast to the room;
 * incoming sync events are applied to the player. No custom buttons.
 */
export function SyncedPlayer({ roomCode }) {
  const { t } = useTranslation();
  const playerRef = useRef(null);
  const unsubRef = useRef(null);
  /** When true, we're applying a remote sync – don't broadcast the next play/pause/seek event. */
  const applyingRemoteSyncRef = useRef(false);

  const sendSync = useCallback(
    (event, payload = {}) => {
      roomService.sync(roomCode, { event, payload }).catch(() => {
        message.error(t("room.syncFailed"));
      });
    },
    [roomCode, t]
  );

  useEffect(() => {
    if (!roomCode) return;
    unsubRef.current = subscribeRoomSync(roomCode, (data) => {
      if (!data || typeof data !== "object") return;
      const ev = data.event;
      const payload = data.payload ?? {};
      const player = playerRef.current;
      applyingRemoteSyncRef.current = true;
      applySyncToPlayer(player, ev, payload);
      setTimeout(() => {
        applyingRemoteSyncRef.current = false;
      }, 300);
    });
    return () => {
      if (unsubRef.current) unsubRef.current();
    };
  }, [roomCode]);

  const handlePlay = useCallback(() => {
    if (applyingRemoteSyncRef.current) return;
    sendSync("play");
  }, [sendSync]);

  const handlePause = useCallback(() => {
    if (applyingRemoteSyncRef.current) return;
    sendSync("pause");
  }, [sendSync]);

  const handleSeeked = useCallback(() => {
    if (applyingRemoteSyncRef.current) return;
    const video = getVideoEl(playerRef.current);
    if (video != null && typeof video.currentTime === "number") {
      sendSync("seek", {
        seconds: video.currentTime,
        playing: !video.paused,
      });
    }
  }, [sendSync]);

  return (
    <div className="synced-player">
      <div className="synced-player-iframe-wrapper">
        <div className="synced-player-iframe">
          <ReactPlayer
            ref={playerRef}
            src={ROOM_VIDEO_URL}
            width="100%"
            height="100%"
            controls
            onPlay={handlePlay}
            onPause={handlePause}
            onSeeked={handleSeeked}
            config={{
              file: {
                attributes: { controlsList: "nodownload" },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
