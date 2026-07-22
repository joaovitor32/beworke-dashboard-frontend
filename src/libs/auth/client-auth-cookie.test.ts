import cookies from 'js-cookie';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { appConfig } from '@/config/app-config';

import {
  getAuthCookie,
  getProfileCookie,
  removeAuthCookie,
  setAuthCookie,
  setProfileCookie,
} from './client-auth-cookie';

vi.mock('js-cookie', () => ({
  default: {
    get: vi.fn(),
    set: vi.fn(),
    remove: vi.fn(),
  },
}));

vi.mock('@/config/app-config', () => ({
  appConfig: {
    token: 'agenus_session_auth_token',
    profile: 'agenus_session_profile',
  },
}));

describe('clientAuthCookie Integration Lifecycle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should pull authorization strings correctly from storage matching configurations keys', () => {
    const dummyToken = 'jwt-active-session-token';
    vi.mocked(cookies.get).mockImplementation(
      () => dummyToken as string & { [key: string]: string },
    );

    const result = getAuthCookie();

    expect(cookies.get).toHaveBeenCalledWith(appConfig.token);
    expect(result).toBe(dummyToken);
  });

  it('should persist structural tokens with explicit options and secure browser constraints', () => {
    const tokenToCommit = 'jwt-injected-from-signin';

    setAuthCookie(tokenToCommit);

    expect(cookies.set).toHaveBeenCalledWith(appConfig.token, tokenToCommit, {
      expires: 7,
      path: '/',
      sameSite: 'lax',
      secure: false,
    });
  });

  it('should persist ROOT/PARTNER profile cookie for middleware gates', () => {
    setProfileCookie('PARTNER');

    expect(cookies.set).toHaveBeenCalledWith(appConfig.profile, 'PARTNER', {
      expires: 7,
      path: '/',
      sameSite: 'lax',
      secure: false,
    });
  });

  it('should read only valid profile cookie values', () => {
    vi.mocked(cookies.get).mockReturnValue('ROOT' as never);
    expect(getProfileCookie()).toBe('ROOT');

    vi.mocked(cookies.get).mockReturnValue('invalid' as never);
    expect(getProfileCookie()).toBeUndefined();
  });

  it('should clear token and profile cookies together on sign-out', () => {
    removeAuthCookie();

    expect(cookies.remove).toHaveBeenCalledWith(appConfig.token, { path: '/' });
    expect(cookies.remove).toHaveBeenCalledWith(appConfig.profile, { path: '/' });
  });
});
