import { env } from '../../config';

export const googleLoginUrl = new URL('/auth/google', env.VITE_API_URL).href;
