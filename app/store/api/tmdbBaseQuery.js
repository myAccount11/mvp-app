import { tmdbClient } from "../../services/api/tmdbClient";
import { getTmdbLanguageCode, DEFAULT_LANGUAGE } from "../../i18n/config";

/**
 * TMDB API baseQuery for RTK Query.
 * Returns { data } or { error } shaped the way RTKQ expects.
 * Automatically adds language parameter from Redux store if not provided.
 */
export const tmdbBaseQuery =
  () =>
  async (args, api) => {
    try {
      // RTK Query passes { getState, dispatch, endpoint, type, forced } as api parameter
      const { url, method = "GET", data, params = {}, headers } = args;
      const state = api.getState ? api.getState() : null;
      const tmdbCode = state?.language?.tmdbCode || getTmdbLanguageCode(DEFAULT_LANGUAGE);
      
      // Add language parameter if not already provided
      const paramsWithLanguage = {
        ...params,
        language: params.language || tmdbCode,
      };

      const result = await tmdbClient.request({
        url,
        method,
        data,
        params: paramsWithLanguage,
        headers,
      });
      return { data: result.data };
    } catch (axiosError) {
      return {
        error: {
          status: axiosError?.response?.status ?? "FETCH_ERROR",
          data: axiosError?.response?.data ?? axiosError?.message,
        },
      };
    }
  };

