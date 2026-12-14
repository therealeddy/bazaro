import axios, { type AxiosError, type AxiosInstance, isAxiosError } from 'axios';

import { queryClient } from '../../config';
import { SESSIONS_URL, sessionsService } from '../sessions';
import { currentUserQuery } from '../users';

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
      if (isUnauthenticated(refreshError)) endSession();
      throw refreshError;
    }

    return axios.request(error.config!);
  });
}

function endSession() {
  const [currentUserKey] = currentUserQuery.queryKey;

  queryClient.setQueryData(currentUserQuery.queryKey, null);
  queryClient.removeQueries({ predicate: ({ queryKey }) => queryKey[0] !== currentUserKey });
}

export function isUnauthenticated(error: unknown): error is AxiosError {
  return isAxiosError(error) && error.response?.status === 401;
}

function isAccessTokenExpired(error: unknown): error is AxiosError {
  return isUnauthenticated(error) && !error.config?.url?.startsWith(SESSIONS_URL);
}
