import { api } from '../api';
import type { CreateSession } from './types';

export const SESSIONS_URL = '/sessions';

export const sessionsService = {
  async create(session: CreateSession) {
    await api.post(SESSIONS_URL, session);
  },

  async refresh() {
    await api.post(`${SESSIONS_URL}/refresh`);
  },

  async delete() {
    await api.delete(SESSIONS_URL);
  },
};
