/**
 * Laravel Echo client for Reverb (Pusher protocol).
 * Used by WatchRoom to subscribe to room sync events.
 *
 * Env: VITE_REVERB_APP_KEY, VITE_REVERB_HOST, VITE_REVERB_PORT, VITE_REVERB_SCHEME
 * Optional: VITE_REVERB_DEBUG=true to log connection and sync events.
 */
import Echo from "laravel-echo";
import Pusher from "pusher-js";

if (typeof window !== "undefined") {
  window.Pusher = Pusher;
}

const REVERB_APP_KEY = import.meta.env.VITE_REVERB_APP_KEY || "my-app-key";
const REVERB_HOST = import.meta.env.VITE_REVERB_HOST || "localhost";
const REVERB_PORT = import.meta.env.VITE_REVERB_PORT || "8081";
const REVERB_SCHEME = import.meta.env.VITE_REVERB_SCHEME || "http";
const REVERB_DEBUG = import.meta.env.VITE_REVERB_DEBUG === "true" || import.meta.env.DEV;
const useTLS = REVERB_SCHEME === "https";

let echoInstance = null;

/**
 * @returns {import("laravel-echo").Echo | null}
 */
export function getEcho() {
  if (typeof window === "undefined") return null;
  if (echoInstance) return echoInstance;
  try {
    if (REVERB_DEBUG) {
      console.log("[Echo] Connecting to Reverb:", {
        key: REVERB_APP_KEY,
        wsHost: REVERB_HOST,
        wsPort: REVERB_PORT,
        scheme: REVERB_SCHEME,
      });
    }
    echoInstance = new Echo({
      broadcaster: "reverb",
      key: REVERB_APP_KEY,
      wsHost: REVERB_HOST,
      wsPort: Number(REVERB_PORT),
      wssPort: Number(REVERB_PORT),
      forceTLS: useTLS,
      enabledTransports: ["ws", "wss"],
      disableStats: true,
    });
    return echoInstance;
  } catch (e) {
    console.warn("[Echo] Reverb not available:", e);
    return null;
  }
}

/**
 * Subscribe to room sync events.
 * @param {string} roomCode
 * @param {(data: { event: string, payload: Record<string, unknown> }) => void} onSync
 * @returns {() => void} unsubscribe
 */
export function subscribeRoomSync(roomCode, onSync) {
  const echo = getEcho();
  if (!echo) {
    if (REVERB_DEBUG) console.warn("[Echo] Not connected, cannot subscribe to room.", roomCode);
    return () => {};
  }

  const channelName = `room.${roomCode}`;
  const channel = echo.channel(channelName);
  channel.listen(".sync", (raw) => {
    let data = raw;
    if (raw && typeof raw.data === "string") {
      try {
        data = JSON.parse(raw.data);
      } catch (_) {
        data = raw;
      }
    } else if (raw && typeof raw.data === "object" && raw.data !== null) {
      data = raw.data;
    }
    if (REVERB_DEBUG) console.log("[Echo] Sync received:", data);
    onSync(data);
  });

  if (REVERB_DEBUG) console.log("[Echo] Subscribed to channel:", channelName);

  return () => {
    echo.leave(channelName);
  };
}
