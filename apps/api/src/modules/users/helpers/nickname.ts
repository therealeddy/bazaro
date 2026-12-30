import { randomInt } from 'node:crypto';

const NICKNAME_MIN_LENGTH = 3;
const NICKNAME_MAX_LENGTH = 30;
const SUFFIX_LENGTH = 5;

export function nicknameFromEmail(email: string) {
  const [localPart = ''] = email.split('@');

  return localPart
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '_')
    .slice(0, NICKNAME_MAX_LENGTH - SUFFIX_LENGTH)
    .padEnd(NICKNAME_MIN_LENGTH, '_');
}

export function withRandomSuffix(nickname: string) {
  return `${nickname}_${randomInt(1000, 10000)}`;
}
