import { useTranslations } from 'use-intl';

import { AuthFooter, AuthHeading, AuthLayout, OauthLogin } from '../../layouts';
import { paths } from '../../routes';
import { RegisterForm } from './RegisterForm';

export function RegisterPage() {
  const t = useTranslations('register');

  return (
    <AuthLayout>
      <AuthHeading title={t('title')} description={t('description')} />
      <OauthLogin />
      <RegisterForm />
      <AuthFooter question={t('hasAccount')} linkLabel={t('login')} to={paths.login} />
    </AuthLayout>
  );
}
