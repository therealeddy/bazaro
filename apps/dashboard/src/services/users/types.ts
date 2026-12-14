export type User = {
  id: string;
  name: string;
  email: string;
  nickname: string;
  emailVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateUser = {
  name: string;
  email: string;
  nickname: string;
  password: string;
};
