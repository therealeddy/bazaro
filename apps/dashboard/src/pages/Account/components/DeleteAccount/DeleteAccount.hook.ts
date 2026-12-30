import { useState } from 'react';

export function useDeleteAccount(nickname: string) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [confirmation, setConfirmation] = useState('');

  function changeDialogOpen(open: boolean) {
    setIsDialogOpen(open);
    if (!open) setConfirmation('');
  }

  return {
    isDialogOpen,
    changeDialogOpen,
    confirmation,
    setConfirmation,
    isConfirmed: confirmation === nickname,
  };
}
