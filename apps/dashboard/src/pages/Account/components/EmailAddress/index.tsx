import { BadgeCheck, CircleAlert } from 'lucide-react';
import { useTranslations } from 'use-intl';

import { FormField, Input } from '@bazaro/ui';

import type { User } from '../../../../services/users/types';
import { SettingsSection } from '../../../../templates';

function VerificationStatus({ isVerified }: { isVerified: boolean }) {
  const t = useTranslations('account.email');
  const Icon = isVerified ? BadgeCheck : CircleAlert;

  return (
    <p className="flex items-center gap-1.5 text-xs text-muted">
      <Icon aria-hidden className={isVerified ? 'size-4 text-success' : 'size-4 text-warning'} />
      {isVerified ? t('verified') : t('unverified')}
    </p>
  );
}

export function EmailAddress({ user }: { user: User }) {
  const t = useTranslations('account.email');

  return (
    <SettingsSection title={t('title')} description={t('description')}>
      <div className="grid gap-2">
        <FormField label={t('label')} hint={t('readOnlyHint')}>
          <Input
            type="email"
            value={user.email}
            readOnly
            className="bg-raised text-muted hover:border-line"
          />
        </FormField>
        <VerificationStatus isVerified={user.emailVerifiedAt !== null} />
      </div>
    </SettingsSection>
  );
}
