import { baseApi } from "./baseApi";

/**
 * Rooms API – create room (auth), get room by code (public).
 * Sync is done via roomService.sync() from WatchRoom (no cache).
 */
export const roomsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createRoom: build.mutation({
      query: ({ frontend_base_url, ...payload }) => ({
        url: "/rooms",
        method: "POST",
        data: payload,
        params: frontend_base_url ? { frontend_base_url } : undefined,
      }),
      invalidatesTags: ["Room"],
    }),
    getRoomByCode: build.query({
      query: (code) => ({
        url: `/rooms/${code}`,
        method: "GET",
      }),
      providesTags: (_result, _err, code) => [{ type: "Room", id: code }],
    }),
  }),
});

export const { useCreateRoomMutation, useLazyGetRoomByCodeQuery, useGetRoomByCodeQuery } =
  roomsApi;
