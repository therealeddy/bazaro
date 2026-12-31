export function createAccount() {
  const id = Date.now();
  const password = 'Password123!';

  return {
    name: 'Jane Doe',
    email: `jane.${id}@example.com`,
    nickname: `jane_${id}`,
    password,
    passwordConfirmation: password,
  };
}

export type Account = ReturnType<typeof createAccount>;
