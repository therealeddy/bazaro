import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

import { SettingsSection } from '../../../../templates';

export function PasswordForm() {
  const t = useTranslations('account.password');
  const passwordVisibility = useTranslations('passwordVisibility');
  const visibilityLabels = {
    showLabel: passwordVisibility('show'),
    hideLabel: passwordVisibility('hide'),
  };

  return (
    <SettingsSection title={t('title')} description={t('description')}>
      <form noValidate onSubmit={(event) => event.preventDefault()} className="grid gap-5">
        <FormField label={t('current')}>
          <Input
            name="currentPassword"
            isPassword
            autoComplete="current-password"
            {...visibilityLabels}
          />
        </FormField>
        <FormField label={t('new')} hint={t('newHint')}>
          <Input name="newPassword" isPassword autoComplete="new-password" {...visibilityLabels} />
        </FormField>
        <FormField label={t('confirmation')}>
          <Input
            name="newPasswordConfirmation"
            isPassword
            autoComplete="new-password"
            {...visibilityLabels}
          />
        </FormField>
        <Button type="submit" className="justify-self-start rounded-lg">
          {t('submit')}
        </Button>
      </form>
    </SettingsSection>
  );
}
