import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

import { getFieldError } from '../../../../services/api/errors';
import type { User } from '../../../../services/users/types';
import { SettingsSection } from '../../../../templates';
import { useProfileForm } from './ProfileForm.hook';

export function ProfileForm({ user }: { user: User }) {
  const t = useTranslations('account.profile');
  const account = useTranslations('account');
  const { register, errors, isSubmitting, onSubmit } = useProfileForm(user);

  return (
    <SettingsSection title={t('title')} description={t('description')}>
      <form noValidate onSubmit={onSubmit} className="grid gap-5">
        <FormField label={t('name')} error={getFieldError(errors.name, t('validation.name'))}>
          <Input {...register('name')} type="text" autoComplete="name" />
        </FormField>
        <FormField
          label={t('nickname')}
          error={getFieldError(errors.nickname, t('validation.nickname'))}
          hint={t('nicknameHint')}
        >
          <Input
            {...register('nickname')}
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
          />
        </FormField>
        <Button type="submit" isLoading={isSubmitting} className="justify-self-start rounded-lg">
          {account('save')}
        </Button>
      </form>
    </SettingsSection>
  );
}
