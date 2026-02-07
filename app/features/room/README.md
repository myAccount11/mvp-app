# Watch Together (Room) Feature

## Overview

- **Create Room**: On movie/TV detail page, logged-in users see "Create Room". Clicking it creates a room and shows a shareable link.
- **Join**: Anyone with the link opens `/:locale/room/:code`, sees the same media and a synced player.
- **Sync**: Play, pause, and seek are broadcast via Laravel Reverb so all participants stay in sync.

## Frontend structure

- **`CreateRoomButton.jsx`** – Button + modal with join URL and copy. Used in MovieDetail sidebar.
- **`../../store/api/roomsApi.js`** – RTK Query: `createRoom`, `getRoomByCode`.
- **`../../services/api/roomService.js`** – Raw API: create, getByCode, sync (for broadcasting from the player).
- **`../../services/echo/echoClient.js`** – Laravel Echo (Reverb/Pusher). `subscribeRoomSync(roomCode, onSync)` for receiving sync events.
- **`../../pages/WatchRoom/`** – Room page: loads room by code, renders `SyncedPlayer`, subscribes to Echo.

## Environment (optional)

For Reverb connection in WatchRoom, set in `.env`:

```env
VITE_REVERB_APP_KEY=your-reverb-app-key
VITE_REVERB_HOST=localhost
VITE_REVERB_PORT=8080
VITE_REVERB_SCHEME=http
```

Defaults: `localhost:8080`, key `app-key` (must match backend Reverb config).

## Backend

- **API**: See `mvp-app-api/WATCH_ROOMS_SETUP.md` for Reverb install and env.
- **Endpoints**: `POST /api/rooms` (auth), `GET /api/rooms/{code}`, `POST /api/rooms/{code}/sync`.

## Sync behavior

The player is an iframe (Kinopoisk/iframe.cloud). We cannot control play/pause from JS. We can:

- **Seek**: When someone clicks "Seek & sync", we broadcast `seek` with `seconds`. Others receive it and the iframe `src` is updated with `?start=...` so their player jumps to that time (if the embed supports it).
- **Play / Pause**: We broadcast only; the iframe state does not change. Useful for "host paused" UI or future players that support control.

For full play/pause/seek sync you’d use a player we control (e.g. ReactPlayer with a supported URL).
