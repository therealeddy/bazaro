import { useTranslations } from 'use-intl';

import { AuthFooter, AuthHeading, AuthLayout, OauthLogin } from '../../layouts';
import { paths } from '../../routes';
import { LoginForm } from './LoginForm';

export function LoginPage() {
  const t = useTranslations('login');

  return (
    <AuthLayout>
      <AuthHeading title={t('title')} description={t('description')} />
      <OauthLogin />
      <LoginForm />
      <AuthFooter question={t('noAccount')} linkLabel={t('createAccount')} to={paths.register} />
    </AuthLayout>
  );
}
