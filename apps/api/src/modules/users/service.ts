import { hash } from '@node-rs/argon2';

import type {
  ChangePasswordInput,
  CreateUserInput,
  UpdateProfileInput,
} from '@bazaro/shared/modules';

import { AppError } from '../../errors';
import { sessionsRepository } from '../sessions/repository';
import { sessionsService } from '../sessions/service';
import { confirmsCurrentPassword, nicknameFromEmail, withRandomSuffix } from './helpers';
import { usersRepository } from './repository';
import type { CreateUserWithOauthInput, OauthAccountInput } from './types';

async function findAvailableNickname(email: string) {
  const baseNickname = nicknameFromEmail(email);
  let nickname = baseNickname;

  while (await usersRepository.findByNickname(nickname)) {
    nickname = withRandomSuffix(baseNickname);
  }

  return nickname;
}

async function ensureNicknameIsAvailable(nickname: string, ownerId?: string) {
  const userWithNickname = await usersRepository.findByNickname(nickname);

  if (userWithNickname && userWithNickname.id !== ownerId) {
    throw new AppError(409, 'users.errors.nicknameAlreadyInUse', 'nickname');
  }
}

export const usersService = {
  async create({ name, email, nickname, password }: CreateUserInput) {
    const userWithEmail = await usersRepository.findByEmail(email);

    if (userWithEmail) {
      throw new AppError(409, 'users.errors.emailAlreadyInUse', 'email');
    }

    await ensureNicknameIsAvailable(nickname);

    const passwordHash = await hash(password);

    return usersRepository.create({ name, email, nickname, passwordHash });
  },

  async createWithOauth({ email, name, provider, providerAccountId }: CreateUserWithOauthInput) {
    return usersRepository.create({
      email,
      name,
      nickname: await findAvailableNickname(email),
      emailVerifiedAt: new Date(),
      oauthAccounts: { create: { provider, providerAccountId } },
    });
  },

  claimWithOauth(id: string, oauthAccount: OauthAccountInput) {
    const now = new Date();

    return usersRepository.update(id, {
      emailVerifiedAt: now,
      passwordHash: null,
      sessions: { updateMany: { where: { revokedAt: null }, data: { revokedAt: now } } },
      oauthAccounts: { create: oauthAccount },
    });
  },

  linkOauthAccount(id: string, oauthAccount: OauthAccountInput, { verifyEmail = false } = {}) {
    return usersRepository.update(id, {
      oauthAccounts: { create: oauthAccount },
      ...(verifyEmail && { emailVerifiedAt: new Date() }),
    });
  },

  async findProfile(id: string) {
    const user = await usersRepository.findProfileById(id);

    if (!user) {
      throw new AppError(404, 'users.errors.notFound');
    }

    const { passwordHash, oauthAccounts, ...profile } = user;

    return {
      ...profile,
      hasPassword: passwordHash !== null,
      providers: oauthAccounts.map(({ provider }) => provider),
    };
  },

  async updateProfile(id: string, input: UpdateProfileInput) {
    if (input.nickname) {
      await ensureNicknameIsAvailable(input.nickname, id);
    }

    await usersRepository.update(id, input);

    return this.findProfile(id);
  },

  async changePassword(id: string, { currentPassword, newPassword }: ChangePasswordInput) {
    const user = await usersRepository.findCredentialsById(id);

    if (!user) {
      throw new AppError(404, 'users.errors.notFound');
    }

    const isCurrentPasswordConfirmed = await confirmsCurrentPassword(
      user.passwordHash,
      currentPassword,
    );

    if (!isCurrentPasswordConfirmed) {
      throw new AppError(400, 'users.errors.wrongCurrentPassword', 'currentPassword');
    }

    await usersRepository.update(id, { passwordHash: await hash(newPassword) });
    await sessionsRepository.revokeAllFromUser(id);

    return sessionsService.start(id);
  },

  async delete(id: string) {
    await usersRepository.delete(id);
  },
};
