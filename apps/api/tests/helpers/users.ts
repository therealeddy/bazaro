import request from 'supertest';

import { app } from '../../src/app';

export const newUser = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  nickname: 'jane_doe',
  password: 'Password123!',
  passwordConfirmation: 'Password123!',
};

export function signUp(data: object = newUser) {
  return request(app).post('/users').send(data);
}

export async function logIn(login = newUser.email, password = newUser.password) {
  const agent = request.agent(app);

  await agent.post('/sessions').send({ login, password });

  return agent;
}
