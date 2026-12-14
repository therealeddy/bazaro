import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useTranslations } from 'use-intl';

import { useToast } from '@bazaro/ui';

import { paths } from '../../../routes';
import { usersService } from '../../../services';
import { setFormErrors } from '../../../services/api/errors';
import { type RegisterFields, registerSchema } from './RegisterForm.schema';

export function useRegisterForm() {
  const t = useTranslations('register');
  const navigate = useNavigate();
  const toast = useToast();

  const { register, control, handleSubmit, setError, formState } = useForm<RegisterFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', nickname: '', password: '', passwordConfirmation: '' },
  });

  const { errors } = formState;

  const createUser = useMutation({
    mutationFn: usersService.create,
    onSuccess: () => {
      toast.success(t('success.title'), t('success.description'));
      navigate(paths.login);
    },
    onError: (error) => setFormErrors(setError, error),
  });

  return {
    register,
    control,
    errors,
    isSubmitting: createUser.isPending,
    onSubmit: handleSubmit(({ name, email, nickname, password }) =>
      createUser.mutate({ name, email, nickname, password }),
    ),
  };
}
