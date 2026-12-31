export const avatarIds = [
  'panda',
  'cat',
  'dog',
  'fox',
  'bear',
  'rabbit',
  'owl',
  'frog',
  'koala',
  'penguin',
  'pig',
] as const;

export type AvatarId = (typeof avatarIds)[number];
