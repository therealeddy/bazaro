import { useMutation } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { useTranslations } from 'use-intl';

import { useToast } from '@bazaro/ui';

import { usersService } from '../../../../services';
import { endSession } from '../../../../services/api/refresh';

export function useDeleteAccount(nickname: string) {
  const t = useTranslations('account.deleteAccount');
  const toast = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [confirmation, setConfirmation] = useState('');
  const isConfirmed = confirmation === nickname;

  const deleteAccount = useMutation({
    mutationFn: usersService.deleteCurrent,
    onSuccess: () => {
      toast.success(t('deleted'));
      endSession();
    },
  });

  function changeDialogOpen(open: boolean) {
    setIsDialogOpen(open);
    if (!open) setConfirmation('');
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (isConfirmed) deleteAccount.mutate();
  }

  return {
    isDialogOpen,
    changeDialogOpen,
    confirmation,
    setConfirmation,
    isConfirmed,
    isDeleting: deleteAccount.isPending,
    submit,
  };
}
