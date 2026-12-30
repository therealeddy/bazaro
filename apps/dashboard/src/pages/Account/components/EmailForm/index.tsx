import { BadgeCheck, CircleAlert } from 'lucide-react';
import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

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

export function EmailForm({ user }: { user: User }) {
  const t = useTranslations('account');

  return (
    <SettingsSection title={t('email.title')} description={t('email.description')}>
      <form noValidate onSubmit={(event) => event.preventDefault()} className="grid gap-5">
        <div className="grid gap-2">
          <FormField label={t('email.label')}>
            <Input
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              defaultValue={user.email}
            />
          </FormField>
          <VerificationStatus isVerified={user.emailVerifiedAt !== null} />
        </div>
        <Button type="submit" className="justify-self-start rounded-lg">
          {t('save')}
        </Button>
      </form>
    </SettingsSection>
  );
}
