import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { User } from '@/store/services/auth';
import {
  clearSession,
  sessionReducer,
  sessionSelectors,
  setLoading,
  setSession,
  updateUser,
} from './session.slice';
import type { SessionState } from './session.slice';

describe('sessionSlice Reducer & Selectors', () => {
  const dummyUser = {
    id: 'usr-123',
    name: 'Gustavo',
    email: 'dev@agenus.com',
    platformRole: 'ROOT',
  } as unknown as User;
  const initialState: SessionState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
  };
  const MOCK_JWT_TOKEN = 'jwt-token-agenus';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with standard default credentials state', () => {
    const result = sessionReducer(undefined, { type: '@@INIT' });
    expect(result).toEqual(initialState);
  });

  it('should apply credentials in setSession without cookie side-effects', () => {
    const payloadState = { user: dummyUser, token: MOCK_JWT_TOKEN };
    const nextState = sessionReducer(initialState, setSession(payloadState));

    expect(nextState.user).toBe(dummyUser);
    expect(nextState.token).toBe(MOCK_JWT_TOKEN);
    expect(nextState.isAuthenticated).toBe(true);
  });

  it('should clear session state', () => {
    const withSession = sessionReducer(
      initialState,
      setSession({ user: dummyUser, token: MOCK_JWT_TOKEN }),
    );
    const cleared = sessionReducer(withSession, clearSession());

    expect(cleared.user).toBeNull();
    expect(cleared.token).toBeNull();
    expect(cleared.isAuthenticated).toBe(false);
  });

  it('should set loading flag', () => {
    const nextState = sessionReducer(initialState, setLoading(true));
    expect(nextState.isLoading).toBe(true);
  });

  it('should update user partially', () => {
    const withSession = sessionReducer(
      initialState,
      setSession({ user: dummyUser, token: MOCK_JWT_TOKEN }),
    );
    const nextState = sessionReducer(withSession, updateUser({ name: 'Updated' }));
    expect(nextState.user?.name).toBe('Updated');
  });

  it('should accept null credentials in setSession', () => {
    const nextState = sessionReducer(initialState, setSession({ user: null, token: null }));

    expect(nextState.user).toBeNull();
    expect(nextState.token).toBeNull();
    expect(nextState.isAuthenticated).toBe(false);
  });

  it('should correctly filter and return user details context via selectSession selector', () => {
    const globalState = {
      session: {
        user: dummyUser,
        token: 'active-session-token',
        isAuthenticated: true,
        isLoading: false,
      },
    };

    expect(sessionSelectors.selectSession(globalState)).toBe(dummyUser);
    expect(sessionSelectors.selectAppProfile(globalState)).toBe('ROOT');
  });
});
