import { prisma } from '../../database';
import type { Prisma } from '../../generated/prisma/client';

export const usersRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  findByNickname(nickname: string) {
    return prisma.user.findUnique({ where: { nickname } });
  },

  create(data: Prisma.UserCreateInput) {
    return prisma.user.create({ data });
  },
};
