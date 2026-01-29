import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { baseApi } from "./api/baseApi";
import { tmdbApi } from "./api/tmdbApi";
import authReducer from "./slices/authSlice";
import languageReducer, { initializeLanguage } from "./slices/languageSlice";
import { getLocaleFromPathname } from "../i18n/config";
import i18n from "../i18n/config";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    language: languageReducer,
    [baseApi.reducerPath]: baseApi.reducer,
    [tmdbApi.reducerPath]: tmdbApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(baseApi.middleware, tmdbApi.middleware),
});

setupListeners(store.dispatch);

/**
 * Sync locale from URL before first paint so:
 * 1) No flash of wrong language (Russian then English on reload).
 * 2) API calls (tmdbBaseQuery) use correct language from Redux from the start.
 * Runs only on client; server sets i18n in entry.server.jsx.
 */
if (typeof window !== "undefined") {
  const pathname = window.location.pathname || "";
  const locale = getLocaleFromPathname(pathname);
  store.dispatch(initializeLanguage(locale));
  i18n.language = locale;
}





