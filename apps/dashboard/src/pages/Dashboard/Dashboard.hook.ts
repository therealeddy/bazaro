import { useMutation, useQuery } from '@tanstack/react-query';

import { currentUserQuery, sessionsService } from '../../services';
import { endSession } from '../../services/api/refresh';

export function useDashboard() {
  const { data: currentUser } = useQuery(currentUserQuery);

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
