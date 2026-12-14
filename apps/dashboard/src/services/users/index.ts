import { queryOptions } from '@tanstack/react-query';

import { queryClient } from '../../config';
import { api } from '../api';
import { isUnauthenticated } from '../api/refresh';
import type { CreateUser, User } from './types';

const USERS_URL = '/users';

export const usersService = {
  async create(user: CreateUser) {
    const { data } = await api.post<User>(USERS_URL, user);
    return data;
  },

  async getCurrent() {
    try {
      const { data } = await api.get<User>(`${USERS_URL}/me`);
      return data;
    } catch (error) {
      if (isUnauthenticated(error)) return null;
      throw error;
    }
  },
};

const ONE_MINUTE_MS = 60 * 1000;

export const currentUserQuery = queryOptions({
  queryKey: ['current-user'],
  queryFn: usersService.getCurrent,
  retry: false,
  staleTime: ONE_MINUTE_MS,
});

export function clearCurrentUser() {
  queryClient.setQueryData(currentUserQuery.queryKey, null);
}
