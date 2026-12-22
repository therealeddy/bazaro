import { afterAll, beforeEach } from 'vitest';

import { prisma } from '../../src/database';

beforeEach(async () => {
  const tables = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables
    WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'
  `;
  const tableNames = tables.map(({ tablename }) => `"${tablename}"`).join(', ');

  await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${tableNames} CASCADE`);
});

afterAll(async () => {
  await prisma.$disconnect();
});
