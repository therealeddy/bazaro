import { queryOptions } from '@tanstack/react-query';

import { api } from '../api';
import type { CreateUser, User } from './types';

export const usersService = {
  async create(user: CreateUser) {
    const { data } = await api.post<User>('/users', user);
    return data;
  },

  async getCurrent() {
    const { data } = await api.get<User>('/users/me');
    return data;
  },
};

export const currentUserQuery = queryOptions({
  queryKey: ['current-user'],
  queryFn: usersService.getCurrent,
  retry: false,
});
