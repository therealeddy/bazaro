import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import type { User } from '@bazaro/shared/modules';

import { setFormErrors } from '../../../../services/api/errors';
import { useUpdateProfile } from '../../hooks';
import { type ProfileFields, profileFormSchema } from './ProfileForm.schema';

export function useProfileForm(user: User) {
  const updateProfile = useUpdateProfile();

  const { register, handleSubmit, setError, formState } = useForm<ProfileFields>({
    resolver: zodResolver(profileFormSchema),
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
