import { env } from '../../config';
import { api } from '../api';

const GOOGLE_URL = '/auth/google';

export const googleLoginUrl = new URL(GOOGLE_URL, env.VITE_API_URL).href;

export const googleLinkUrl = new URL(`${GOOGLE_URL}/link`, env.VITE_API_URL).href;

export const oauthService = {
  async unlinkGoogle() {
    await api.delete(GOOGLE_URL);
  },
};
