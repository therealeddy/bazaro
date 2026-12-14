import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

import { paths } from '../../../../routes';

export function LoginForm() {
  const t = useTranslations('login');
  const passwordVisibility = useTranslations('passwordVisibility');
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(paths.dashboard);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
      <FormField label={t('login')} htmlFor="login">
        <Input
          id="login"
          name="login"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
        />
      </FormField>

      <FormField label={t('password')} htmlFor="password">
        <Input
          id="password"
          name="password"
          isPassword
          autoComplete="current-password"
          showLabel={passwordVisibility('show')}
          hideLabel={passwordVisibility('hide')}
        />
      </FormField>

      <Button type="submit" size="lg" className="mt-2 w-full rounded-lg">
        {t('submit')}
      </Button>
    </form>
  );
}
