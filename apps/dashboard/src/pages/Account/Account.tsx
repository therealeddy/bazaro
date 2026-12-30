import { useTranslations } from 'use-intl';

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
    <>
      <title>{`${t('title')} · Bazaro`}</title>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold tracking-[-0.02em]">{t('title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('description')}</p>
        <div className="mt-8">
          <ProfilePicture name={currentUser.name} />
          <ProfileForm user={currentUser} />
          <EmailForm user={currentUser} />
          <PasswordForm />
          <ConnectedAccounts />
          <DeleteAccount nickname={currentUser.nickname} />
        </div>
      </div>
    </>
  );
}
