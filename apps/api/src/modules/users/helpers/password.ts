import { verify } from '@node-rs/argon2';

export async function confirmsCurrentPassword(
  passwordHash: string | null,
  currentPassword?: string,
) {
  if (!passwordHash) {
    return true;
  }

  if (!currentPassword) {
    return false;
  }

  return verify(passwordHash, currentPassword);
}
