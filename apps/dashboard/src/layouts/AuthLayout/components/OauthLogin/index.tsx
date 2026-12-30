import { useSearchParams } from 'react-router';
import { useTranslations } from 'use-intl';

import { Button, Divider, FieldError } from '@bazaro/ui';

import { googleLogo } from '../../../../assets';
import { googleLoginUrl } from '../../../../services';

const OAUTH_ERROR = 'oauth';

export function OauthLogin() {
  const t = useTranslations('oauth');
  const [searchParams] = useSearchParams();
  const hasFailed = searchParams.get('error') === OAUTH_ERROR;

  return (
    <div className="mt-6">
      <Button asChild variant="outline" size="lg" className="w-full rounded-lg">
        <a href={googleLoginUrl}>
          <img src={googleLogo} alt="" width={20} height={20} />
          {t('google')}
        </a>
      </Button>
      {hasFailed && <FieldError className="mt-3 text-sm text-pretty">{t('error')}</FieldError>}
      <Divider className="mt-6">{t('divider')}</Divider>
    </div>
  );
}
