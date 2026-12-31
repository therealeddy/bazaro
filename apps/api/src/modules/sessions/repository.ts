import { prisma } from '../../database';
import type { Prisma } from '../../generated/prisma/client';

async function revokeActiveSessions(where: Prisma.SessionWhereInput) {
  const { count } = await prisma.session.updateMany({
    where: { ...where, revokedAt: null },
    data: { revokedAt: new Date() },
  });

  return count;
}

export const sessionsRepository = {
  findByRefreshTokenHash(refreshTokenHash: string) {
    return prisma.session.findUnique({ where: { refreshTokenHash } });
  },

  create(data: Prisma.SessionUncheckedCreateInput) {
    return prisma.session.create({ data });
  },

  async revoke(id: string) {
    const revokedCount = await revokeActiveSessions({ id });

    return revokedCount === 1;
  },

  revokeByRefreshTokenHash(refreshTokenHash: string) {
    return revokeActiveSessions({ refreshTokenHash });
  },

  revokeAllFromUser(userId: string) {
    return revokeActiveSessions({ userId });
  },
};
