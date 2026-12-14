import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useTranslations } from 'use-intl';

import { paths } from '../../../routes';
import { usersService } from '../../../services';
import { getApiError } from '../../../services/api/errors';
import { setFormErrors } from '../../../services/api/schema-error';
import { type RegisterFields, registerSchema } from './RegisterForm.schema';

export function useRegisterForm() {
  const t = useTranslations('register');
  const navigate = useNavigate();

  const { register, handleSubmit, setError, formState } = useForm<RegisterFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', nickname: '', password: '', passwordConfirmation: '' },
  });

  const { errors } = formState;

  const createUser = useMutation({
    mutationFn: usersService.create,
    onSuccess: () => navigate(paths.login),
    onError: (error) => setFormErrors(setError, getApiError(error), t('unexpectedError')),
  });

  return {
    register,
    errors,
    isSubmitting: createUser.isPending,
    onSubmit: handleSubmit(({ name, email, nickname, password }) =>
      createUser.mutate({ name, email, nickname, password }),
    ),
  };
}
