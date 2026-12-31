import type { AvatarId } from '@bazaro/shared/modules';
import { cn } from '@bazaro/ui';

import { avatars } from '../../assets';
import { getInitials } from '../../utils';

type UserAvatarProps = {
  name: string;
  avatarId?: AvatarId | null;
  className?: string;
};

export function UserAvatar({ name, avatarId, className }: UserAvatarProps) {
  const avatarClassName = cn('size-9 shrink-0 rounded-full', className);

  if (avatarId) {
    return <img src={avatars[avatarId]} alt="" className={avatarClassName} />;
  }

  return (
    <span
      aria-hidden
      className={cn('grid place-items-center bg-raised text-xs font-semibold', avatarClassName)}
    >
      {getInitials(name)}
    </span>
  );
}
