import axios, { type AxiosError, type AxiosInstance, isAxiosError } from 'axios';

import { SESSIONS_URL } from '../sessions';

export function setupSessionRefresh(api: AxiosInstance) {
  let refreshInProgress: Promise<unknown> | null = null;

  function refreshSession() {
    refreshInProgress ??= navigator.locks
      .request('session-refresh', () => api.post(`${SESSIONS_URL}/refresh`))
      .finally(() => {
        refreshInProgress = null;
      });

    return refreshInProgress;
  }

  api.interceptors.response.use(undefined, async (error: unknown) => {
    if (!isAccessTokenExpired(error)) throw error;

    await refreshSession();
    return axios.request(error.config!);
  });
}

function isAccessTokenExpired(error: unknown): error is AxiosError {
  return (
    isAxiosError(error) &&
    error.response?.status === 401 &&
    !error.config?.url?.startsWith(SESSIONS_URL)
  );
}
