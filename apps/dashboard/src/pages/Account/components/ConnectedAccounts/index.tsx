import { useTranslations } from 'use-intl';

import { Button } from '@bazaro/ui';

import { googleLogo } from '../../../../assets';
import { SettingsSection } from '../../../../templates';

export function ConnectedAccounts({ isGoogleConnected }: { isGoogleConnected: boolean }) {
  const t = useTranslations('account.connectedAccounts');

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
        <Button type="button" variant="outline" size="sm" className="rounded-lg">
          {isGoogleConnected ? t('disconnect') : t('connect')}
        </Button>
      </div>
    </SettingsSection>
  );
}
