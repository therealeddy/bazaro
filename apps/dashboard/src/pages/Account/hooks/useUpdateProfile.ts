import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'use-intl';

import { useToast } from '@bazaro/ui';

import { currentUserQuery, usersService } from '../../../services';

export function useUpdateProfile() {
  const t = useTranslations('account');
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usersService.updateProfile,
    onSuccess: (user) => {
      queryClient.setQueryData(currentUserQuery.queryKey, user);
      toast.success(t('saved'));
    },
  });
}
