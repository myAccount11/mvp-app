import { baseApi } from "../../store/api/baseApi";

/**
 * Backend routes (Laravel):
 * POST /api/auth/register
 * POST /api/auth/login
 * GET  /api/auth/me (auth:sanctum)
 * POST /api/auth/logout (auth:sanctum)
 */
export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation({
      query: ({ email, password }) => ({
        url: "/auth/login",
        method: "POST",
        data: {
          login: email,
          password,
          device_name: "web",
        },
      }),
    }),
    register: build.mutation({
      query: (payload) => ({
        url: "/auth/register",
        method: "POST",
        data: payload,
      }),
    }),
    me: build.query({
      query: () => ({
        url: "/auth/me",
        method: "GET",
      }),
      providesTags: ["Me"],
    }),
    logout: build.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Me"],
    }),
    deleteAccount: build.mutation({
      query: () => ({
        url: "/auth/account",
        method: "DELETE",
      }),
      invalidatesTags: ["Me"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useMeQuery,
  useLazyMeQuery,
  useLogoutMutation,
  useDeleteAccountMutation,
} = authApi;




