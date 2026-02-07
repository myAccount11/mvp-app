/**
 * Room API service – create room, get room by code, broadcast sync.
 * Used by roomsApi (RTK Query) and by WatchRoom for sync calls.
 */

import { axiosClient } from "./axiosClient";

const ROOMS = "/rooms";

export const roomService = {
  /**
   * Create a watch room (requires auth).
   * @param {{ media_type: 'movie'|'tv', tmdb_id: number, kinopoisk_id?: string, title?: string }} payload
   * @param {{ frontend_base_url?: string }} options
   */
  async create(payload, options = {}) {
    const { data } = await axiosClient.post(ROOMS, payload, {
      params: options,
    });
    return data;
  },

  /**
   * Get room by code (public).
   * @param {string} code
   * @param {{ frontend_base_url?: string }} options
   */
  async getByCode(code, options = {}) {
    const { data } = await axiosClient.get(`${ROOMS}/${code}`, {
      params: options,
    });
    return data;
  },

  /**
   * Broadcast sync event to room (play / pause / seek). Public.
   * @param {string} code
   * @param {{ event: 'play'|'pause'|'seek', payload?: { seconds?: number } }} body
   */
  async sync(code, body) {
    const { data } = await axiosClient.post(`${ROOMS}/${code}/sync`, body);
    return data;
  },
};
