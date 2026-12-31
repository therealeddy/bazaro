import { createHash, randomBytes } from 'node:crypto';
import { jwtVerify, SignJWT } from 'jose';

import { env } from '../../../config';

export const ACCESS_TOKEN_MAX_AGE_MS = 15 * 60 * 1000;
export const REFRESH_TOKEN_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const JWT_ALGORITHM = 'HS256';

const jwtSecret = new TextEncoder().encode(env.JWT_SECRET);

export function signAccessToken(userId: string) {
  return new SignJWT()
    .setProtectedHeader({ alg: JWT_ALGORITHM })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_MAX_AGE_MS / 1000}s`)
    .sign(jwtSecret);
}

export async function getUserIdFromAccessToken(accessToken: string) {
  try {
    const { payload } = await jwtVerify(accessToken, jwtSecret, { algorithms: [JWT_ALGORITHM] });

    return payload.sub ?? null;
  } catch {
    return null;
  }
}

export function generateRefreshToken() {
  return randomBytes(32).toString('base64url');
}

export function hashRefreshToken(refreshToken: string) {
  return createHash('sha256').update(refreshToken).digest('hex');
}
