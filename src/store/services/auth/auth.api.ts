import { setAuthCookie, setProfileCookie } from '@/lib/auth/client-auth-cookie';
import { setSession, toAppProfile } from '@/store/slices/session.slice';

import { api } from '../api/base-api';
import type { SessionResponse, SignInDto, SignInResponse } from './auth.types';

/** Persist token + ROOT/PARTNER profile cookie used by edge middleware. */
function persistSessionCookies(token: string, platformRole: SessionResponse['user']['platformRole']) {
  const profile = toAppProfile(platformRole);
  setAuthCookie(token);
  if (profile) setProfileCookie(profile);
}

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Fetches the current authenticated session (cookie/token-based).
    getSession: builder.query<SessionResponse, void>({
      query: () => ({
        url: '/auth/sessions',
        method: 'POST',
      }),
      // Cache tags so other endpoints can invalidate/refetch the session.
      providesTags: [
        { type: 'Auth', id: 'SESSION' },
        { type: 'Session', id: 'CURRENT' },
      ],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          if (data.token && data.user) {
            persistSessionCookies(data.token, data.user.platformRole);
            dispatch(setSession({ user: data.user, token: data.token }));
          }
        } catch {
          // SessionProvider handles 401 via onSignOut
        }
      },
    }),
    // Authenticates with email/password and returns session data.
    signIn: builder.mutation<SignInResponse, SignInDto>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      // Login must not send an auth header (user is not authenticated yet).
      extraOptions: { skipAuth: true },
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          // Persist session and hard-redirect home after a successful login.
          if (data.token && data.user) {
            persistSessionCookies(data.token, data.user.platformRole);
            dispatch(setSession({ user: data.user, token: data.token }));
            window.location.href = '/';
          }
        } catch {
          // Error surfaced to the form via isError / unwrap()
        }
      },
    }),
  }),
  overrideExisting: false,
});

export const { useGetSessionQuery, useLazyGetSessionQuery, useSignInMutation } = authApi;
