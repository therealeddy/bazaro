import { api } from '../api';
import type { CreateUser, User } from './types';

export const usersService = {
  async create(user: CreateUser) {
    const { data } = await api.post<User>('/users', user);
    return data;
  },
};
