import { useState } from 'react';

import type { AvatarId } from '../../../../assets';

export function useProfilePicture(avatarId: AvatarId | null) {
  const [selectedAvatarId, setSelectedAvatarId] = useState(avatarId);

  return { selectedAvatarId, selectAvatar: setSelectedAvatarId };
}
