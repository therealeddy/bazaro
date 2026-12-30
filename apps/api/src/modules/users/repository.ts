import { prisma } from '../../database';
import type { Prisma } from '../../generated/prisma/client';

export const usersRepository = {
  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  findProfileById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      omit: { passwordHash: false },
      include: { oauthAccounts: { select: { provider: true } } },
    });
  },

  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  findByNickname(nickname: string) {
    return prisma.user.findUnique({ where: { nickname } });
  },

  findCredentialsById(id: string) {
    return prisma.user.findUnique({ where: { id }, select: { passwordHash: true } });
  },

  findCredentialsByLogin(login: string) {
    return prisma.user.findFirst({
      where: { OR: [{ email: login }, { nickname: login }] },
      select: { id: true, passwordHash: true },
    });
  },

  create(data: Prisma.UserCreateInput) {
    return prisma.user.create({ data });
  },

  update(id: string, data: Prisma.UserUpdateInput) {
    return prisma.user.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.user.delete({ where: { id } });
  },
};
