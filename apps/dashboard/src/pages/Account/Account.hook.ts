import { useSuspenseQuery } from '@tanstack/react-query';

import { currentUserQuery } from '../../services';

export function useAccount() {
  const { data: currentUser } = useSuspenseQuery(currentUserQuery);

  return { currentUser };
}
