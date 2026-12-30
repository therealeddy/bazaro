import { queryOptions } from '@tanstack/react-query';

import { api } from '../api';
import { isUnauthenticated } from '../api/refresh';
import type { ChangePassword, CreateUser, UpdateProfile, User } from './types';

const USERS_URL = '/users';

export const usersService = {
  async create(user: CreateUser) {
    const { data } = await api.post<User>(USERS_URL, user);
    return data;
  },

  async updateProfile(profile: UpdateProfile) {
    const { data } = await api.patch<User>(`${USERS_URL}/me`, profile);
    return data;
  },

  async changePassword(password: ChangePassword) {
    await api.put(`${USERS_URL}/me/password`, password);
  },

  async deleteCurrent() {
    await api.delete(`${USERS_URL}/me`);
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
