'use client';

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { User } from '@/store/services/auth';

import { toAppProfile } from './session.utils';
import type { AppProfile } from './session.utils';

export type SessionState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

const initialState: SessionState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
};

type SetSessionPayload = {
  user: User | null;
  token: string | null;
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<SetSessionPayload>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = Boolean(action.payload.user && action.payload.token);
      state.isLoading = false;
    },
    clearSession: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (!state.user) return;
      state.user = { ...state.user, ...action.payload };
    },
  },
});

export const { setSession, clearSession, setLoading, updateUser } = sessionSlice.actions;

export const sessionReducer = sessionSlice.reducer;

export const sessionSelectors = {
  selectSession: (state: { session: SessionState }) => state.session.user,
  selectToken: (state: { session: SessionState }) => state.session.token,
  selectIsAuthenticated: (state: { session: SessionState }) => state.session.isAuthenticated,
  selectIsLoading: (state: { session: SessionState }) => state.session.isLoading,
  selectAppProfile: (state: { session: SessionState }): AppProfile | null =>
    toAppProfile(state.session.user?.platformRole),
};

export type { AppProfile };
export { toAppProfile, isRootProfile, isPartnerProfile } from './session.utils';
