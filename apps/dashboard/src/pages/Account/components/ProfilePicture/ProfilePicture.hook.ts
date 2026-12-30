import { useState } from 'react';

import type { AvatarId } from '../../../../assets';

export function useProfilePicture() {
  const [selectedAvatarId, setSelectedAvatarId] = useState<AvatarId | null>(null);

  return { selectedAvatarId, selectAvatar: setSelectedAvatarId };
}
