import { useTranslations } from 'use-intl';

import { Button, FormField, Input } from '@bazaro/ui';

import { getFieldError } from '../../../services/api/errors';
import { useLoginForm } from './LoginForm.hook';

export function LoginForm() {
  const t = useTranslations('login');
  const passwordVisibility = useTranslations('passwordVisibility');
  const { register, errors, isSubmitting, onSubmit } = useLoginForm();

  return (
    <form noValidate onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
      <FormField label={t('login')} error={getFieldError(errors.login, t('validation.login'))}>
        <Input
          {...register('login')}
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
        />
      </FormField>

      <FormField
        label={t('password')}
        error={getFieldError(errors.password, t('validation.password'))}
      >
        <Input
          {...register('password')}
          isPassword
          autoComplete="current-password"
          showLabel={passwordVisibility('show')}
          hideLabel={passwordVisibility('hide')}
        />
      </FormField>

      <Button type="submit" size="lg" isLoading={isSubmitting} className="mt-2 w-full rounded-lg">
        {t('submit')}
      </Button>
    </form>
  );
}
