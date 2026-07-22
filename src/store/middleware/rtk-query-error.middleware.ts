import type { Middleware } from '@reduxjs/toolkit';
import { isRejectedWithValue } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { removeAuthCookie } from '@/lib/auth/client-auth-cookie';

import { api } from '../services/api/base-api';
import { pushFeedback } from '../slices/feedback.slice';
import { clearSession } from '../slices/session.slice';

/** Endpoints that may return 401 during auth — clear session, but skip the toast. */
const SILENT_401_ENDPOINTS = new Set(['getSession', 'signIn']);

/** Errors handled by forms (validation/conflict) — no global toast. */
const LOCAL_ERROR_STATUSES = new Set([400, 422, 409]);

/** Human-readable message from an RTK Query error (network, parse, or API body). */
function extractErrorMessage(error: FetchBaseQueryError): string {
  if (error.status === 'FETCH_ERROR') return 'Network request failed';
  if (error.status === 'TIMEOUT_ERROR') return 'Request timed out';
  if (error.status === 'PARSING_ERROR') return 'Failed to parse response';

  const data = error.data;
  if (typeof data === 'object' && data !== null && 'message' in data) {
    return String((data as { message: unknown }).message);
  }
  if (typeof data === 'string') return data;
  if (typeof error.status === 'string') return error.error?.toString() ?? 'Unknown fetch error';

  return `Request failed with status ${error.status}`;
}

/**
 * Toast text for this status, or `null` to stay silent.
 * 401/403 use fixed copy; 400/422/409 are left to local UI.
 */
function resolveFeedbackMessage(
  status: FetchBaseQueryError['status'],
  endpoint: string | undefined,
  fallback: string,
): string | null {
  if (status === 401) {
    return SILENT_401_ENDPOINTS.has(endpoint ?? '') ? null : 'Sua sessão expirou';
  }
  if (status === 403) return 'Acesso negado';
  if (LOCAL_ERROR_STATUSES.has(status as number)) return null;
  return fallback;
}

/**
 * Global Redux middleware for RTK Query errors.
 * Registered in `store/index.ts` after `api.middleware`.
 *
 * Flow: log → clear auth on 401 → enqueue toast via `pushFeedback`
 * (rendered by FeedbackListener).
 */
export const rtkQueryErrorMiddleware: Middleware = (storeApi) => (next) => (action) => {
  // Only handle rejections with a payload (query/mutation errors).
  if (!isRejectedWithValue(action)) {
    return next(action);
  }

  const error = action.payload as FetchBaseQueryError;
  const endpoint = (action.meta as { arg?: { endpointName?: string } } | undefined)?.arg
    ?.endpointName;
  const message = extractErrorMessage(error);

  console.error({ endpoint, status: error.status, message });

  // Invalid session: clear cookie/state/cache and force re-login outside /auth/*.
  if (error.status === 401) {
    removeAuthCookie();
    storeApi.dispatch(clearSession());
    storeApi.dispatch(api.util.resetApiState());

    if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/auth/')) {
      window.location.href = '/auth/sign-in';
    }
  }

  const feedbackMessage = resolveFeedbackMessage(error.status, endpoint, message);
  if (feedbackMessage) {
    storeApi.dispatch(pushFeedback({ type: 'error', message: feedbackMessage }));
  }

  // Forward so reducers and other middleware still run.
  return next(action);
};
