import { axiosClient } from "../../services/api/axiosClient";

/**
 * Minimal axios baseQuery for RTK Query.
 * Returns { data } or { error } shaped the way RTKQ expects.
 */
export const axiosBaseQuery =
  () =>
  async ({ url, method, data, params, headers }) => {
    try {
      const result = await axiosClient.request({
        url,
        method,
        data,
        params,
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





