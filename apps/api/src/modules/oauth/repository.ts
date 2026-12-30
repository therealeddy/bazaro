import { prisma } from '../../database';

export const oauthRepository = {
  findUserByAccount(provider: string, providerAccountId: string) {
    return prisma.oauthAccount
      .findUnique({ where: { provider_providerAccountId: { provider, providerAccountId } } })
      .user();
  },

  linkToUser(userId: string, provider: string, providerAccountId: string) {
    return prisma.oauthAccount.create({ data: { userId, provider, providerAccountId } });
  },
};
