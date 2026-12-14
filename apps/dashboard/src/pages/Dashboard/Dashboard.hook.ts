import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { paths } from '../../routes';
import { currentUserQuery, sessionsService } from '../../services';

export function useDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: currentUser } = useQuery(currentUserQuery);

  const deleteSession = useMutation({
    mutationFn: sessionsService.delete,
    onSuccess: () => {
      queryClient.clear();
      navigate(paths.login);
    },
  });

  return {
    currentUser,
    isLoggingOut: deleteSession.isPending,
    logOut: () => deleteSession.mutate(),
  };
}
