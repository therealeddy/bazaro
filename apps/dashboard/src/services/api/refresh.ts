import axios, { type AxiosError, type AxiosInstance, isAxiosError } from 'axios';

import { SESSIONS_URL, sessionsService } from '../sessions';
import { clearCurrentUser } from '../users';

export function setupSessionRefresh(api: AxiosInstance) {
  let refreshInProgress: Promise<unknown> | null = null;

  function refreshSession() {
    refreshInProgress ??= navigator.locks
      .request('session-refresh', () => sessionsService.refresh())
      .finally(() => {
        refreshInProgress = null;
      });

    return refreshInProgress;
  }

  api.interceptors.response.use(undefined, async (error: unknown) => {
    if (!isAccessTokenExpired(error)) throw error;

    try {
      await refreshSession();
    } catch (refreshError) {
      if (isUnauthenticated(refreshError)) clearCurrentUser();
      throw refreshError;
    }

    return axios.request(error.config!);
  });
}

export function isUnauthenticated(error: unknown): error is AxiosError {
  return isAxiosError(error) && error.response?.status === 401;
}

function isAccessTokenExpired(error: unknown): error is AxiosError {
  return isUnauthenticated(error) && !error.config?.url?.startsWith(SESSIONS_URL);
}
