import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'use-intl';

import { type CreateSessionInput, createSessionSchema } from '@bazaro/shared/modules';
import { useToast } from '@bazaro/ui';

import { currentUserQuery, sessionsService } from '../../../services';
import { setFormErrors } from '../../../services/api/errors';

export function useLoginForm() {
  const t = useTranslations('login');
  const queryClient = useQueryClient();
  const toast = useToast();

  const { register, handleSubmit, setError, formState } = useForm<CreateSessionInput>({
    resolver: zodResolver(createSessionSchema),
    defaultValues: { login: '', password: '' },
  });

  const { errors } = formState;

  const createSession = useMutation({
    mutationFn: sessionsService.create,
    onSuccess: async () => {
      await queryClient.query({ ...currentUserQuery, staleTime: 0 });
      toast.success(t('success'));
    },
    onError: (error) => setFormErrors(setError, error),
  });

  return {
    register,
    errors,
    isSubmitting: createSession.isPending,
    onSubmit: handleSubmit((fields) => createSession.mutate(fields)),
  };
}
