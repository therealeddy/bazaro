import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { setFormErrors } from '../../../../services/api/errors';
import type { User } from '../../../../services/users/types';
import { useUpdateProfile } from '../../hooks';
import { type ProfileFields, profileSchema } from './ProfileForm.schema';

export function useProfileForm(user: User) {
  const updateProfile = useUpdateProfile();

  const { register, handleSubmit, setError, formState } = useForm<ProfileFields>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, nickname: user.nickname },
  });

  return {
    register,
    errors: formState.errors,
    isSubmitting: updateProfile.isPending,
    onSubmit: handleSubmit((profile) =>
      updateProfile.mutate(profile, { onError: (error) => setFormErrors(setError, error) }),
    ),
  };
}
