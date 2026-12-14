import { useId } from 'react';
import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

import { getFieldError } from '../../../services/api/errors';
import { PasswordRequirements } from './PasswordRequirements';
import { useRegisterForm } from './RegisterForm.hook';

export function RegisterForm() {
  const t = useTranslations('register');
  const passwordVisibility = useTranslations('passwordVisibility');
  const passwordRequirementsId = useId();
  const { register, control, errors, isSubmitting, onSubmit } = useRegisterForm();

  return (
    <form noValidate onSubmit={onSubmit} className="mt-8 grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <FormField label={t('name')} error={getFieldError(errors.name, t('validation.name'))}>
        <Input {...register('name')} type="text" autoComplete="name" />
      </FormField>

      <FormField label={t('email')} error={getFieldError(errors.email, t('validation.email'))}>
        <Input
          {...register('email')}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
        />
      </FormField>

      <FormField
        label={t('nickname')}
        error={getFieldError(errors.nickname, t('validation.nickname'))}
        hint={t('nicknameHint')}
        className="sm:col-span-2"
      >
        <Input
          {...register('nickname')}
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
        />
      </FormField>

      <FormField
        label={t('password')}
        error={getFieldError(errors.password, t('validation.password'))}
        describedBy={passwordRequirementsId}
      >
        <Input
          {...register('password', { deps: ['passwordConfirmation'] })}
          isPassword
          autoComplete="new-password"
          showLabel={passwordVisibility('show')}
          hideLabel={passwordVisibility('hide')}
        />
      </FormField>

      <PasswordRequirements
        id={passwordRequirementsId}
        control={control}
        className="sm:order-1 sm:col-span-2"
      />

      <FormField
        label={t('passwordConfirmation')}
        error={getFieldError(errors.passwordConfirmation, t('validation.passwordConfirmation'))}
      >
        <Input
          {...register('passwordConfirmation')}
          isPassword
          autoComplete="new-password"
          showLabel={passwordVisibility('show')}
          hideLabel={passwordVisibility('hide')}
        />
      </FormField>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="mt-2 w-full rounded-lg sm:order-1 sm:col-span-2"
      >
        {isSubmitting ? t('submitting') : t('submit')}
      </Button>
    </form>
  );
}
