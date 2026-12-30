import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

import { getFieldError } from '../../../../services/api/errors';
import { SettingsSection } from '../../../../templates';
import { usePasswordForm } from './PasswordForm.hook';

export function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const t = useTranslations('account.password');
  const passwordVisibility = useTranslations('passwordVisibility');
  const { register, errors, isSubmitting, onSubmit } = usePasswordForm(hasPassword);
  const visibilityLabels = {
    showLabel: passwordVisibility('show'),
    hideLabel: passwordVisibility('hide'),
  };

  return (
    <SettingsSection
      title={t('title')}
      description={hasPassword ? t('description') : t('createDescription')}
    >
      <form noValidate onSubmit={onSubmit} className="grid gap-5">
        {hasPassword && (
          <FormField
            label={t('current')}
            error={getFieldError(errors.currentPassword, t('validation.currentPassword'))}
          >
            <Input
              {...register('currentPassword')}
              isPassword
              autoComplete="current-password"
              {...visibilityLabels}
            />
          </FormField>
        )}
        <FormField
          label={t('new')}
          hint={t('newHint')}
          error={getFieldError(errors.newPassword, t('validation.newPassword'))}
        >
          <Input
            {...register('newPassword', { deps: ['newPasswordConfirmation'] })}
            isPassword
            autoComplete="new-password"
            {...visibilityLabels}
          />
        </FormField>
        <FormField
          label={t('confirmation')}
          error={getFieldError(
            errors.newPasswordConfirmation,
            t('validation.newPasswordConfirmation'),
          )}
        >
          <Input
            {...register('newPasswordConfirmation')}
            isPassword
            autoComplete="new-password"
            {...visibilityLabels}
          />
        </FormField>
        <Button type="submit" isLoading={isSubmitting} className="justify-self-start rounded-lg">
          {hasPassword ? t('submit') : t('create')}
        </Button>
      </form>
    </SettingsSection>
  );
}
