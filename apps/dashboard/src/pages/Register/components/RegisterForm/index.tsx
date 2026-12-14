import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useTranslations } from 'use-intl';

import { Button, FormField, getFieldHintId, Input } from '@bazaro/ui';

import { paths } from '../../../../routes';

export function RegisterForm() {
  const t = useTranslations('register');
  const passwordVisibility = useTranslations('passwordVisibility');
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(paths.dashboard);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-8 grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <FormField label={t('name')} htmlFor="name">
        <Input id="name" name="name" type="text" autoComplete="name" />
      </FormField>

      <FormField label={t('email')} htmlFor="email">
        <Input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
        />
      </FormField>

      <FormField
        label={t('nickname')}
        htmlFor="nickname"
        hint={t('nicknameHint')}
        className="sm:col-span-2"
      >
        <Input
          id="nickname"
          name="nickname"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          aria-describedby={getFieldHintId('nickname')}
        />
      </FormField>

      <FormField label={t('password')} htmlFor="password" hint={t('passwordHint')}>
        <Input
          id="password"
          name="password"
          isPassword
          autoComplete="new-password"
          showLabel={passwordVisibility('show')}
          hideLabel={passwordVisibility('hide')}
          aria-describedby={getFieldHintId('password')}
        />
      </FormField>

      <FormField label={t('passwordConfirmation')} htmlFor="passwordConfirmation">
        <Input
          id="passwordConfirmation"
          name="passwordConfirmation"
          isPassword
          autoComplete="new-password"
          showLabel={passwordVisibility('show')}
          hideLabel={passwordVisibility('hide')}
        />
      </FormField>

      <Button type="submit" size="lg" className="mt-2 w-full rounded-lg sm:col-span-2">
        {t('submit')}
      </Button>
    </form>
  );
}
