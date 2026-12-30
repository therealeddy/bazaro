import { useTranslations } from 'use-intl';

import { Button } from '@bazaro/ui';

import { avatarIds } from '../../../../assets';
import { UserAvatar } from '../../../../components';
import { SettingsSection } from '../../../../templates';
import { AvatarOption } from '../AvatarOption';
import { useProfilePicture } from './ProfilePicture.hook';

export function ProfilePicture({ name }: { name: string }) {
  const t = useTranslations('account');
  const { selectedAvatarId, selectAvatar } = useProfilePicture();

  return (
    <SettingsSection
      title={t('profilePicture.title')}
      description={t('profilePicture.description')}
    >
      <form noValidate onSubmit={(event) => event.preventDefault()} className="grid gap-5">
        <fieldset>
          <legend className="sr-only">{t('profilePicture.legend')}</legend>
          <div className="grid w-fit grid-cols-6 gap-3">
            <AvatarOption
              label={t('profilePicture.initials')}
              isSelected={selectedAvatarId === null}
              onSelect={() => selectAvatar(null)}
            >
              <UserAvatar name={name} className="size-12 text-sm" />
            </AvatarOption>
            {avatarIds.map((avatarId) => (
              <AvatarOption
                key={avatarId}
                label={t(`profilePicture.avatars.${avatarId}`)}
                isSelected={selectedAvatarId === avatarId}
                onSelect={() => selectAvatar(avatarId)}
              >
                <UserAvatar name={name} avatarId={avatarId} className="size-12" />
              </AvatarOption>
            ))}
          </div>
        </fieldset>
        <Button type="submit" className="justify-self-start rounded-lg">
          {t('save')}
        </Button>
      </form>
    </SettingsSection>
  );
}
