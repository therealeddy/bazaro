import { useMutation, useSuspenseQuery } from '@tanstack/react-query';

import { currentUserQuery, sessionsService } from '../../../../services';
import { endSession } from '../../../../services/api/refresh';

export function useSidebarUser() {
  const { data: currentUser } = useSuspenseQuery(currentUserQuery);

  const deleteSession = useMutation({
    mutationFn: sessionsService.delete,
    onSuccess: endSession,
  });

  return {
    currentUser,
    isLoggingOut: deleteSession.isPending,
    logOut: () => deleteSession.mutate(),
  };
}
