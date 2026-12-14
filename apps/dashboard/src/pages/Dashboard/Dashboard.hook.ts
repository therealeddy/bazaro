import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { paths } from '../../routes';
import { sessionsService } from '../../services';

export function useDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const deleteSession = useMutation({
    mutationFn: sessionsService.delete,
    onSuccess: () => {
      queryClient.clear();
      navigate(paths.login);
    },
  });

  return {
    isLoggingOut: deleteSession.isPending,
    logOut: () => deleteSession.mutate(),
  };
}
