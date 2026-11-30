import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
  facilityId?: string | null;
  avatar?: string | null;
}

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user?: AuthUser | null;
        accessToken: string;
        refreshToken?: string | null;
      }>
    ) => {
      state.accessToken = action.payload.accessToken;
      if (action.payload.refreshToken !== undefined) {
        state.refreshToken = action.payload.refreshToken;
      }
      if (action.payload.user !== undefined) {
        state.user = action.payload.user;
      }
      state.isAuthenticated = true;

      if (typeof window !== 'undefined') {
        localStorage.setItem('itms_access_token', action.payload.accessToken);
        if (action.payload.refreshToken) {
          localStorage.setItem('itms_refresh_token', action.payload.refreshToken);
        }
      }
    },
    hydrateAuthFromStorage: (state) => {
      if (typeof window === 'undefined') return;
      const accessToken = localStorage.getItem('itms_access_token');
      const refreshToken = localStorage.getItem('itms_refresh_token');
      if (accessToken) {
        state.accessToken = accessToken;
        state.refreshToken = refreshToken;
        state.isAuthenticated = true;
      }
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;

      if (typeof window !== 'undefined') {
        localStorage.removeItem('itms_access_token');
        localStorage.removeItem('itms_refresh_token');
      }
    },
  },
});

export const { setCredentials, hydrateAuthFromStorage, logout } = authSlice.actions;
export default authSlice.reducer;
