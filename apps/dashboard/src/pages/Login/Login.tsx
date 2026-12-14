import { useTranslations } from 'use-intl';

import { AuthFooter, AuthHeading, AuthLayout } from '../../layouts';
import { paths } from '../../routes';
import { LoginForm } from './components';

export function LoginPage() {
  const t = useTranslations('login');

  return (
    <AuthLayout>
      <AuthHeading title={t('title')} description={t('description')} />
      <LoginForm />
      <AuthFooter question={t('noAccount')} linkLabel={t('createAccount')} to={paths.register} />
    </AuthLayout>
  );
}
