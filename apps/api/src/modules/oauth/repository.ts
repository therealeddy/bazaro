import { prisma } from '../../database';

export const oauthRepository = {
  findUserByAccount(provider: string, providerAccountId: string) {
    return prisma.oauthAccount
      .findUnique({ where: { provider_providerAccountId: { provider, providerAccountId } } })
      .user();
  },

  findByUser(userId: string, provider: string) {
    return prisma.oauthAccount.findUnique({ where: { userId_provider: { userId, provider } } });
  },

  linkToUser(userId: string, provider: string, providerAccountId: string) {
    return prisma.oauthAccount.create({ data: { userId, provider, providerAccountId } });
  },

  unlinkFromUser(userId: string, provider: string) {
    return prisma.oauthAccount.deleteMany({ where: { userId, provider } });
  },
};
