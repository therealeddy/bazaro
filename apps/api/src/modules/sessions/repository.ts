import { prisma } from '../../database';
import type { Prisma } from '../../generated/prisma/client';

export const sessionsRepository = {
  findByRefreshTokenHash(refreshTokenHash: string) {
    return prisma.session.findUnique({ where: { refreshTokenHash } });
  },

  create(data: Prisma.SessionUncheckedCreateInput) {
    return prisma.session.create({ data });
  },

  async revoke(id: string) {
    const { count } = await prisma.session.updateMany({
      where: { id, revokedAt: null },
      data: { revokedAt: new Date() },
    });

    return count === 1;
  },

  revokeByRefreshTokenHash(refreshTokenHash: string) {
    return prisma.session.updateMany({
      where: { refreshTokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },

  revokeAllFromUser(userId: string) {
    return prisma.session.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },
};
