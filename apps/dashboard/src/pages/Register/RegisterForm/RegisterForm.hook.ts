import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useTranslations } from 'use-intl';

import { type CreateUserInput, createUserSchema } from '@bazaro/shared/modules';
import { useToast } from '@bazaro/ui';

import { paths } from '../../../routes';
import { usersService } from '../../../services';
import { setFormErrors } from '../../../services/api/errors';

export function useRegisterForm() {
  const t = useTranslations('register');
  const navigate = useNavigate();
  const toast = useToast();

  const { register, control, handleSubmit, setError, formState } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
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
    onSubmit: handleSubmit((user) => createUser.mutate(user)),
  };
}
