import { execSync } from 'node:child_process';

export default function setup() {
  execSync('pnpm prisma migrate reset --force', { stdio: 'inherit' });
}
