import type { CreateSessionInput } from '@bazaro/shared/modules';

import { api } from '../api';

export const SESSIONS_URL = '/sessions';

export const sessionsService = {
  async create(session: CreateSessionInput) {
    await api.post(SESSIONS_URL, session);
  },

  async refresh() {
    await api.post(`${SESSIONS_URL}/refresh`);
  },

  async delete() {
    await api.delete(SESSIONS_URL);
  },
};
