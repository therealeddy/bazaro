import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

import type { User } from '../../../../services/users/types';
import { SettingsSection } from '../../../../templates';

export function ProfileForm({ user }: { user: User }) {
  const t = useTranslations('account');

  return (
    <SettingsSection title={t('profile.title')} description={t('profile.description')}>
      <form noValidate onSubmit={(event) => event.preventDefault()} className="grid gap-5">
        <FormField label={t('profile.name')}>
          <Input name="name" type="text" autoComplete="name" defaultValue={user.name} />
        </FormField>
        <FormField label={t('profile.nickname')} hint={t('profile.nicknameHint')}>
          <Input
            name="nickname"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            defaultValue={user.nickname}
          />
        </FormField>
        <Button type="submit" className="justify-self-start rounded-lg">
          {t('save')}
        </Button>
      </form>
    </SettingsSection>
  );
}
