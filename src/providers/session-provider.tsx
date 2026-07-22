'use client';

import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { createContext, useCallback, useContext, useEffect, useRef } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import {
  AUTH_HOME_REDIRECT_PATHS,
  PUBLIC_PATHS,
  REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE,
  matchesPath,
} from '@/config/public-routes';
import { getAuthCookie, removeAuthCookie } from '@/lib/auth/client-auth-cookie';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resetStateAction } from '@/store/root-reducer';
import { api } from '@/store/services';
import { useLazyGetSessionQuery } from '@/store/services/auth';
import type { User } from '@/store/services/auth';
import {
  clearSession,
  sessionSelectors,
  setLoading,
} from '@/store/slices/session.slice';
import type { AppProfile } from '@/store/slices/session.slice';

interface SessionProviderProps {
  children: React.ReactNode;
}

type SessionContextType = {
  onSignOut: () => void;
  isLoading: boolean;
  user: User | null;
  appProfile: AppProfile | null;
  isAuthenticated: boolean;
};

export const SessionContext = createContext<SessionContextType>({
  onSignOut: () => {},
  isLoading: false,
  user: null,
  appProfile: null,
  isAuthenticated: false,
});

const SessionProvider: React.FC<SessionProviderProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(sessionSelectors.selectSession);
  const isAuthenticated = useAppSelector(sessionSelectors.selectIsAuthenticated);
  const appProfile = useAppSelector(sessionSelectors.selectAppProfile);
  const sessionLoading = useAppSelector(sessionSelectors.selectIsLoading);
  const token = getAuthCookie();
  const sessionInitStarted = useRef(false);
  const isPublic = matchesPath(pathname, PUBLIC_PATHS);
  const shouldRedirectHome = matchesPath(pathname, AUTH_HOME_REDIRECT_PATHS);

  const [getSession, { isLoading: getSessionLoading, isFetching: getSessionFetching }] =
    useLazyGetSessionQuery();

  const onSignOut = useCallback(() => {
    removeAuthCookie();
    dispatch(clearSession());
    dispatch(resetStateAction());
    dispatch(api.util.resetApiState());
    window.location.href = REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE;
  }, [dispatch]);

  const restoreAuthenticatedSession = useCallback(async () => {
    if (shouldRedirectHome) {
      router.replace('/');
      return;
    }
    if (isPublic) return;

    dispatch(setLoading(true));
    const result = await getSession();
    if (!('error' in result) || !result.error) return;

    dispatch(setLoading(false));
    const error = result.error as FetchBaseQueryError;
    if (error.status === 401) onSignOut();
  }, [dispatch, getSession, isPublic, onSignOut, router, shouldRedirectHome]);

  const initiateSession = useCallback(async () => {
    if (token) {
      await restoreAuthenticatedSession();
      return;
    }
    if (!isPublic) {
      router.replace(REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE);
    }
  }, [isPublic, restoreAuthenticatedSession, router, token]);

  useEffect(() => {
    if (sessionInitStarted.current) return;
    sessionInitStarted.current = true;
    void initiateSession();
  }, [initiateSession]);

  return (
    <SessionContext.Provider
      value={{
        onSignOut,
        isLoading: sessionLoading || getSessionLoading || getSessionFetching,
        user,
        appProfile,
        isAuthenticated,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error('useSession must be used within the Session provider');
  }

  return context;
};

export default SessionProvider;
