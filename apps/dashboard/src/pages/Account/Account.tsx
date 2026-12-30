import { useTranslations } from 'use-intl';

import { SettingsPage } from '../../templates';
import { useAccount } from './Account.hook';
import {
  ConnectedAccounts,
  DeleteAccount,
  EmailForm,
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
      <ProfilePicture name={currentUser.name} />
      <ProfileForm user={currentUser} />
      <EmailForm user={currentUser} />
      <PasswordForm />
      <ConnectedAccounts />
      <DeleteAccount nickname={currentUser.nickname} />
    </SettingsPage>
  );
}
