import { useTranslations } from 'use-intl';

import { Button } from '@bazaro/ui';

import { googleLogo } from '../../../../assets';
import { SettingsSection } from '../../../../templates';
import { useConnectedAccounts } from './ConnectedAccounts.hook';

type ConnectedAccountsProps = {
  isGoogleConnected: boolean;
  hasPassword: boolean;
};

export function ConnectedAccounts({ isGoogleConnected, hasPassword }: ConnectedAccountsProps) {
  const t = useTranslations('account.connectedAccounts');
  const { isConnecting, connectGoogle, isDisconnecting, disconnectGoogle } = useConnectedAccounts();
  const canDisconnect = hasPassword;

  return (
    <SettingsSection title={t('title')} description={t('description')}>
      <div className="flex items-center gap-3 rounded-lg border border-line px-4 py-3">
        <img src={googleLogo} alt="" width={20} height={20} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{t('google')}</p>
          <p className="text-xs text-muted">
            {isGoogleConnected ? t('connected') : t('notConnected')}
          </p>
        </div>
        {isGoogleConnected ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            isLoading={isDisconnecting}
            disabled={!canDisconnect}
            onClick={disconnectGoogle}
            className="rounded-lg"
          >
            {t('disconnect')}
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            isLoading={isConnecting}
            onClick={connectGoogle}
            className="rounded-lg"
          >
            {t('connect')}
          </Button>
        )}
      </div>
      {isGoogleConnected && !canDisconnect && (
        <p className="mt-2 text-xs text-pretty text-muted">{t('passwordRequired')}</p>
      )}
    </SettingsSection>
  );
}
