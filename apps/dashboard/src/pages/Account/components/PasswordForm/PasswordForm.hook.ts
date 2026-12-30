import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'use-intl';

import { useToast } from '@bazaro/ui';

import { currentUserQuery, usersService } from '../../../../services';
import { setFormErrors } from '../../../../services/api/errors';
import { getPasswordFormSchema, type PasswordFields } from './PasswordForm.schema';

export function usePasswordForm(hasPassword: boolean) {
  const t = useTranslations('account.password');
  const toast = useToast();
  const queryClient = useQueryClient();

  const { register, handleSubmit, setError, reset, formState } = useForm<PasswordFields>({
    resolver: zodResolver(getPasswordFormSchema(hasPassword)),
    defaultValues: { currentPassword: '', newPassword: '', newPasswordConfirmation: '' },
  });

  const changePassword = useMutation({
    mutationFn: usersService.changePassword,
    onSuccess: () => {
      toast.success(hasPassword ? t('changed') : t('created'));
      reset();
      return queryClient.invalidateQueries(currentUserQuery);
    },
    onError: (error) => setFormErrors(setError, error),
  });

  return {
    register,
    errors: formState.errors,
    isSubmitting: changePassword.isPending,
    onSubmit: handleSubmit(({ currentPassword, newPassword }) =>
      changePassword.mutate(hasPassword ? { currentPassword, newPassword } : { newPassword }),
    ),
  };
}
