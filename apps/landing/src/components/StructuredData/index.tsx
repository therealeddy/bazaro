import { useLocale, useTranslations } from 'next-intl';

import { env, planPrices, PLANS, PRICE_CURRENCY } from '../../config';
import { getHomeUrl, routing } from '../../i18n';

function serialize(data: object) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function StructuredData() {
  const locale = useLocale();
  const site = useTranslations('Site');
  const pricing = useTranslations('Pricing');

  const siteUrl = getHomeUrl(routing.defaultLocale);
  const pageUrl = getHomeUrl(locale);
  const siteName = site('name');
  const organizationId = `${siteUrl}/#organization`;

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/apple-icon`,
      },
      {
        '@type': 'WebSite',
        name: siteName,
        url: siteUrl,
        inLanguage: locale,
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'SoftwareApplication',
        name: siteName,
        description: site('description'),
        url: pageUrl,
        inLanguage: locale,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        publisher: { '@id': organizationId },
        offers: PLANS.map((id) => ({
          '@type': 'Offer',
          name: pricing(`plans.${id}.name`),
          description: pricing(`plans.${id}.description`),
          price: planPrices[id],
          priceCurrency: PRICE_CURRENCY,
          url: env.NEXT_PUBLIC_DASHBOARD_URL,
        })),
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(data) }} />
  );
}
