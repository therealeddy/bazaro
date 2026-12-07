import { hash } from '@node-rs/argon2';

import { AppError } from '../../errors';
import { usersRepository } from './repository';
import type { CreateUserInput } from './schemas';

export const usersService = {
  async create({ password, ...data }: CreateUserInput) {
    if (await usersRepository.findByEmail(data.email)) {
      throw new AppError(409, 'users.errors.emailAlreadyInUse');
    }

    if (await usersRepository.findByNickname(data.nickname)) {
      throw new AppError(409, 'users.errors.nicknameAlreadyInUse');
    }

    const passwordHash = await hash(password);

    return usersRepository.create({ ...data, passwordHash });
  },
};
