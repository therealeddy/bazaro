import { api } from '../api';
import type { CreateSession } from './types';

export const sessionsService = {
  async create(session: CreateSession) {
    await api.post('/sessions', session);
  },

  async delete() {
    await api.delete('/sessions');
  },
};
