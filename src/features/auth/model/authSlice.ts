import type { PayloadAction } from "@reduxjs/toolkit";

import { createAppSlice } from "../../../shared/hooks/createAppSlice";
import { getStoredToken } from "../../../shared/lib/getStoredToken.ts";
import { SESSION_KEYS } from "../../../shared/constants/storage.ts";
import type { SetCredentialsPayload } from "./types/types.ts";
import type { User } from "../../../entities/user/model/types.ts";

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
}

const initialState: AuthState = {
  accessToken: getStoredToken(SESSION_KEYS.ACCESS_TOKEN),
  refreshToken: getStoredToken(SESSION_KEYS.REFRESH_TOKEN),
  user: null,
};

export const authSlice = createAppSlice({
  name: "auth",
  initialState,
  selectors: {
    authStateSelector: (state) => state,
  },
  reducers: {
    setCredentials: (state, action: PayloadAction<SetCredentialsPayload>) => {
      const { accessToken, refreshToken } = action.payload;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;

      localStorage.setItem(SESSION_KEYS.ACCESS_TOKEN, accessToken);
      localStorage.setItem(SESSION_KEYS.REFRESH_TOKEN, refreshToken);
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.user = null;

      localStorage.removeItem(SESSION_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(SESSION_KEYS.REFRESH_TOKEN);
    },
  },
});

export const { setCredentials, setUser, logout } = authSlice.actions;
export const { authStateSelector } = authSlice.selectors;
export const authReducer = authSlice.reducer;
