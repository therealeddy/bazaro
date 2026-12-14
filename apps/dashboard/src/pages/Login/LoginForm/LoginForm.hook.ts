import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useTranslations } from 'use-intl';

import { useToast } from '@bazaro/ui';

import { paths } from '../../../routes';
import { sessionsService } from '../../../services';
import { setFormErrors } from '../../../services/api/errors';
import { type LoginFields, loginSchema } from './LoginForm.schema';

export function useLoginForm() {
  const t = useTranslations('login');
  const navigate = useNavigate();
  const toast = useToast();

  const { register, handleSubmit, setError, formState } = useForm<LoginFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: { login: '', password: '' },
  });

  const { errors } = formState;

  const createSession = useMutation({
    mutationFn: sessionsService.create,
    onSuccess: () => {
      toast.success(t('success'));
      navigate(paths.dashboard);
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
