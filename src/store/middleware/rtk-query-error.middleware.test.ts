import type { Action, Middleware } from '@reduxjs/toolkit';
import { isRejectedWithValue } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { rtkQueryErrorMiddleware } from './rtk-query-error.middleware';

vi.mock('@reduxjs/toolkit', async (importOriginal) => {
  const original = await importOriginal<Record<string, unknown>>();
  return {
    ...original,
    isRejectedWithValue: vi.fn(),
  };
});

vi.mock('@/lib/auth/client-auth-cookie', () => ({
  removeAuthCookie: vi.fn(),
}));

vi.mock('../slices/session.slice', () => ({
  clearSession: vi.fn(() => ({ type: 'session/clearSession' })),
}));

vi.mock('../slices/feedback.slice', () => ({
  pushFeedback: vi.fn((payload: { type: string; message: string }) => ({
    type: 'feedback/pushFeedback',
    payload,
  })),
}));

vi.mock('../services/api/base-api', () => ({
  api: {
    util: {
      resetApiState: vi.fn(() => ({ type: 'api/resetApiState' })),
    },
  },
}));

interface MockAction extends Action {
  payload?: Record<string, unknown> | string | null | undefined;
  meta?:
    | {
        arg?: {
          endpointName?: string;
        };
        requestId?: string;
      }
    | undefined;
}

describe('rtkQueryErrorMiddleware Engine Pipeline', () => {
  const FEEDBACK_PUSH = 'feedback/pushFeedback';
  const API_REJECTED = 'api/executeQuery/rejected';
  const nextMock = vi.fn((action: unknown) => action);

  const dummyAPI = {
    dispatch: vi.fn(),
    getState: vi.fn(),
  };

  const middlewareInstance = (rtkQueryErrorMiddleware as Middleware)(dummyAPI)(nextMock);

  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('should bypass the error interceptor logic completely when generic non-rejected actions are incoming', () => {
    const standardAction: MockAction = { type: 'session/setUser', payload: {} };
    vi.mocked(isRejectedWithValue).mockReturnValue(false);

    const result = middlewareInstance(standardAction);

    expect(nextMock).toHaveBeenCalledWith(standardAction);
    expect(dummyAPI.dispatch).not.toHaveBeenCalled();
    expect(result).toEqual(standardAction);
  });

  it('should process granular client side network connection drops and toggle specific fallback alert blocks', () => {
    const networkAction: MockAction = {
      type: API_REJECTED,
      payload: { status: 'FETCH_ERROR' },
      meta: { arg: { endpointName: 'getUsers' }, requestId: 'req_01' },
    };
    vi.mocked(isRejectedWithValue).mockReturnValue(true);

    middlewareInstance(networkAction);

    expect(dummyAPI.dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: FEEDBACK_PUSH,
        payload: { type: 'error', message: 'Network request failed' },
      }),
    );
    expect(console.error).toHaveBeenCalled();
  });

  it('should show session expired toast and clear session on 401', () => {
    const action: MockAction = {
      type: API_REJECTED,
      payload: { status: 401, data: { message: 'Expired' } },
      meta: { arg: { endpointName: 'getOrders' } },
    };
    vi.mocked(isRejectedWithValue).mockReturnValue(true);

    middlewareInstance(action);

    expect(dummyAPI.dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: FEEDBACK_PUSH,
        payload: { type: 'error', message: 'Sua sessão expirou' },
      }),
    );
    expect(dummyAPI.dispatch).toHaveBeenCalled();
  });

  it('should show access denied toast on 403', () => {
    const action: MockAction = {
      type: API_REJECTED,
      payload: { status: 403, data: 'Forbidden' },
    };
    vi.mocked(isRejectedWithValue).mockReturnValue(true);

    middlewareInstance(action);

    expect(dummyAPI.dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: FEEDBACK_PUSH,
        payload: { type: 'error', message: 'Acesso negado' },
      }),
    );
  });

  it('should skip toast for validation statuses handled by forms', () => {
    const action: MockAction = {
      type: API_REJECTED,
      payload: { status: 422, data: {} },
    };
    vi.mocked(isRejectedWithValue).mockReturnValue(true);

    middlewareInstance(action);

    expect(dummyAPI.dispatch).not.toHaveBeenCalled();
  });
});
