import { createSlice } from "@reduxjs/toolkit";
import { tmdbApi } from "../api/tmdbApi";
import { DEFAULT_LANGUAGE, getTmdbLanguageCode } from "../../i18n/config";

// Initialize with default language immediately
const initialState = {
  locale: DEFAULT_LANGUAGE,
  tmdbCode: getTmdbLanguageCode(DEFAULT_LANGUAGE),
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage: (state, action) => {
      const locale = action.payload;
      state.locale = locale;
      state.tmdbCode = getTmdbLanguageCode(locale);
    },
    // Initialize language from route on app startup
    initializeLanguage: (state, action) => {
      const locale = action.payload || DEFAULT_LANGUAGE;
      state.locale = locale;
      state.tmdbCode = getTmdbLanguageCode(locale);
    },
  },
  extraReducers: (builder) => {
    // Invalidate all TMDB queries when language changes to force refetch with new language
    builder.addMatcher(
      (action) => action.type === "language/setLanguage" || action.type === "language/initializeLanguage",
      (state, action) => {
        // Return updated state - the actual invalidation happens in the component
        return state;
      }
    );
  },
});

export const { setLanguage, initializeLanguage } = languageSlice.actions;

// Action to invalidate all TMDB queries when language changes
export const invalidateTmdbQueries = () => (dispatch) => {
  // Invalidate all TMDB query tags to force refetch with new language
  // When tags are invalidated, RTK Query will refetch queries that provide those tags
  dispatch(tmdbApi.util.invalidateTags(["Movies", "TV", "Trending"]));
};

// Selectors
export const selectLocale = (state) => state.language?.locale || DEFAULT_LANGUAGE;
export const selectTmdbCode = (state) => state.language?.tmdbCode || getTmdbLanguageCode(DEFAULT_LANGUAGE);

export default languageSlice.reducer;

