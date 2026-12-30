import { sessionsService } from '../sessions/service';
import { usersRepository } from '../users/repository';
import { usersService } from '../users/service';
import { oauthRepository } from './repository';
import type { OauthProfile } from './types';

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
};
