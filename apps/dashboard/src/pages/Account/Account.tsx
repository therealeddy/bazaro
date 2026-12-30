import { useTranslations } from 'use-intl';

import { SettingsPage } from '../../templates';
import { useAccount } from './Account.hook';
import {
  ConnectedAccounts,
  DeleteAccount,
  EmailAddress,
  PasswordForm,
  ProfileForm,
  ProfilePicture,
} from './components';

export function AccountPage() {
  const t = useTranslations('account');
  const { currentUser } = useAccount();

  if (!currentUser) return null;

  return (
    <SettingsPage title={t('title')} description={t('description')}>
      <ProfilePicture name={currentUser.name} avatarId={currentUser.avatar} />
      <ProfileForm user={currentUser} />
      <EmailAddress email={currentUser.email} />
      <PasswordForm hasPassword={currentUser.hasPassword} />
      <ConnectedAccounts
        isGoogleConnected={currentUser.providers.includes('google')}
        hasPassword={currentUser.hasPassword}
      />
      <DeleteAccount nickname={currentUser.nickname} />
    </SettingsPage>
  );
}
