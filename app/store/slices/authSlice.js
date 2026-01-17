import { createSlice } from "@reduxjs/toolkit";
import { clearStoredToken, getStoredToken, storeToken } from "../../services/api/authToken";
import { clearAuthToken, setAuthToken } from "../../services/api/axiosClient";

const initialState = {
  token: getStoredToken(),
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { token, user } = action.payload || {};
      state.token = token ?? null;
      state.user = user ?? null;

      if (token) {
        storeToken(token);
        setAuthToken(token);
      } else {
        clearStoredToken();
        clearAuthToken();
      }
    },
    clearCredentials: (state) => {
      state.token = null;
      state.user = null;
      clearStoredToken();
      clearAuthToken();
    },
    setUser: (state, action) => {
      state.user = action.payload ?? null;
    },
  },
});

export const { setCredentials, clearCredentials, setUser } = authSlice.actions;
export default authSlice.reducer;

export const selectAuthToken = (state) => state.auth.token;
export const selectAuthUser = (state) => state.auth.user;
export const selectIsAuthed = (state) => Boolean(state.auth.token);

// Aliases for convenience
export const selectCurrentUser = selectAuthUser;
export const selectIsAuthenticated = selectIsAuthed;

// Named re-export for logout action
export const logout = clearCredentials;



