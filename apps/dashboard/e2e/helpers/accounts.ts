export function createAccount() {
  const id = Date.now();

  return {
    name: 'Jane Doe',
    email: `jane.${id}@example.com`,
    nickname: `jane_${id}`,
    password: 'Password123!',
  };
}

export type Account = ReturnType<typeof createAccount>;
