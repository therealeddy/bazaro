import { type FormEvent, useState } from 'react';

import type { AvatarId } from '@bazaro/shared/modules';

import { useUpdateProfile } from '../../hooks';

export function useProfilePicture(avatarId: AvatarId | null) {
  const [selectedAvatarId, setSelectedAvatarId] = useState(avatarId);
  const updateProfile = useUpdateProfile();

  return {
    selectedAvatarId,
    selectAvatar: setSelectedAvatarId,
    isSubmitting: updateProfile.isPending,
    onSubmit: (event: FormEvent) => {
      event.preventDefault();
      updateProfile.mutate({ avatar: selectedAvatarId });
    },
  };
}
