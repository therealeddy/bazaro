import { randomUUID } from 'node:crypto';
import { hash, verify } from '@node-rs/argon2';

import type { CreateSessionInput } from '@bazaro/shared/modules';

import { AppError } from '../../errors';
import {
  generateRefreshToken,
  hashRefreshToken,
  REFRESH_TOKEN_MAX_AGE_MS,
  signAccessToken,
} from '../../utils';
import { usersRepository } from '../users/repository';
import { sessionsRepository } from './repository';

const passwordHashForUnknownUsers = await hash(randomUUID());

async function startSession(userId: string) {
  const refreshToken = generateRefreshToken();

  await sessionsRepository.create({
    userId,
    refreshTokenHash: hashRefreshToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_MAX_AGE_MS),
  });

  const accessToken = await signAccessToken(userId);

  return { accessToken, refreshToken };
}

export const sessionsService = {
  start: startSession,

  async create({ login, password }: CreateSessionInput) {
    const user = await usersRepository.findCredentialsByLogin(login);
    const passwordHash = user?.passwordHash ?? passwordHashForUnknownUsers;
    const isPasswordCorrect = await verify(passwordHash, password);

    if (!user || !isPasswordCorrect) {
      throw new AppError(401, 'sessions.errors.invalidCredentials');
    }

    return startSession(user.id);
  },

  async refresh(refreshToken: string | undefined) {
    const invalidRefreshToken = new AppError(401, 'sessions.errors.invalidRefreshToken');

    if (!refreshToken) {
      throw invalidRefreshToken;
    }

    const session = await sessionsRepository.findByRefreshTokenHash(hashRefreshToken(refreshToken));

    if (!session || session.expiresAt < new Date()) {
      throw invalidRefreshToken;
    }

    const wasRevokedNow = await sessionsRepository.revoke(session.id);

    if (!wasRevokedNow) {
      await sessionsRepository.revokeAllFromUser(session.userId);
      throw invalidRefreshToken;
    }

    return startSession(session.userId);
  },

  async delete(refreshToken: string | undefined) {
    if (refreshToken) {
      await sessionsRepository.revokeByRefreshTokenHash(hashRefreshToken(refreshToken));
    }
  },
};
