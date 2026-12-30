import axios from 'axios';

import { loadSavedLocale } from '@bazaro/ui';

import { env } from '../../config';
import { storageKeys } from '../../utils';
import { setupSessionRefresh } from './refresh';

export const api = axios.create({
  baseURL: env.VITE_API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  config.headers.set('Accept-Language', loadSavedLocale(storageKeys.locale));
  return config;
});

setupSessionRefresh(api);
