import { useTranslations } from 'use-intl';

import { FormField, Input } from '@bazaro/ui';

import { SettingsSection } from '../../../../templates';

export function EmailAddress({ email }: { email: string }) {
  const t = useTranslations('account.email');

  return (
    <SettingsSection title={t('title')} description={t('description')}>
      <FormField label={t('label')} hint={t('readOnlyHint')}>
        <Input
          type="email"
          value={email}
          readOnly
          className="bg-raised text-muted hover:border-line"
        />
      </FormField>
    </SettingsSection>
  );
}
