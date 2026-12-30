import { AppError } from '../../errors';
import { sessionsService } from '../sessions/service';
import { usersRepository } from '../users/repository';
import { usersService } from '../users/service';
import { oauthRepository } from './repository';
import type { LinkResult, OauthProfile } from './types';

async function findOrCreateUser(
  provider: string,
  { providerAccountId, email, name }: OauthProfile,
) {
  const linkedUser = await oauthRepository.findUserByAccount(provider, providerAccountId);

  if (linkedUser) {
    return linkedUser;
  }

  const userWithSameEmail = await usersRepository.findByEmail(email);

  if (userWithSameEmail?.emailVerifiedAt) {
    await oauthRepository.linkToUser(userWithSameEmail.id, provider, providerAccountId);

    return userWithSameEmail;
  }

  if (userWithSameEmail) {
    return usersService.claimWithOauth(userWithSameEmail.id, { provider, providerAccountId });
  }

  return usersService.createWithOauth({ email, name, provider, providerAccountId });
}

export const oauthService = {
  async logIn(provider: string, profile: OauthProfile) {
    const user = await findOrCreateUser(provider, profile);

    return sessionsService.start(user.id);
  },

  async link(
    userId: string,
    provider: string,
    { providerAccountId, email }: OauthProfile,
  ): Promise<LinkResult> {
    const linkedUser = await oauthRepository.findUserByAccount(provider, providerAccountId);

    if (linkedUser) {
      return linkedUser.id === userId ? 'linked' : 'accountInUse';
    }

    const user = await usersRepository.findById(userId);

    if (!user || (await oauthRepository.findByUser(userId, provider))) {
      return 'failed';
    }

    const isSameEmail = user.email === email;

    await usersRepository.update(userId, {
      oauthAccounts: { create: { provider, providerAccountId } },
      ...(isSameEmail && !user.emailVerifiedAt && { emailVerifiedAt: new Date() }),
    });

    return 'linked';
  },

  async unlink(userId: string, provider: string) {
    const user = await usersRepository.findCredentialsById(userId);

    if (!user?.passwordHash) {
      throw new AppError(400, 'oauth.errors.passwordRequired');
    }

    await oauthRepository.unlinkFromUser(userId, provider);
  },
};
