import { prisma } from '../../database';
import type { Prisma } from '../../generated/prisma/client';

export const sessionsRepository = {
  create(data: Prisma.SessionUncheckedCreateInput) {
    return prisma.session.create({ data });
  },
};
