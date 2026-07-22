import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

export function getErrorStatus(error: unknown): number | string | undefined {
  if (!error || typeof error !== 'object') return undefined;
  if (!('status' in error)) return undefined;
  return (error as FetchBaseQueryError).status;
}

export function getErrorMessage(error: unknown, fallback = 'Ocorreu um erro inesperado'): string {
  if (!error || typeof error !== 'object') return fallback;

  if ('data' in error) {
    const data = (error as FetchBaseQueryError).data;
    if (typeof data === 'object' && data !== null && 'message' in data) {
      return String((data as { message: unknown }).message);
    }
    if (typeof data === 'string') return data;
  }

  if ('message' in error && typeof (error as { message: unknown }).message === 'string') {
    return (error as { message: string }).message;
  }

  return fallback;
}
