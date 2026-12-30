import { useMessages, useTranslations } from 'next-intl';

import { Container } from '@bazaro/ui';

import { CONTACT_EMAIL } from '../../config';
import type { Messages } from '../../i18n';

type SectionId = keyof Messages['privacy']['sections'];

const SECTIONS: SectionId[] = [
  'data',
  'purpose',
  'legalBasis',
  'sharing',
  'cookies',
  'retention',
  'rights',
  'security',
  'children',
  'changes',
  'contact',
];

function PolicySection({ id }: { id: SectionId }) {
  const t = useTranslations('privacy.sections');
  const section = useMessages().privacy.sections[id];
  const items = 'items' in section ? Object.entries(section.items) : [];

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold tracking-tight">{t(`${id}.title`)}</h2>
      <p>
        {t.rich(`${id}.body`, {
          email: CONTACT_EMAIL,
          link: (email) => (
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline">
              {email}
            </a>
          ),
        })}
      </p>
      {items.length > 0 && (
        <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-muted">
          {items.map(([key, text]) => (
            <li key={key}>{text}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function PrivacyPolicy() {
  const t = useTranslations('privacy');

  return (
    <Container className="max-w-3xl py-16 sm:py-24">
      <article className="flex flex-col gap-10 leading-relaxed text-pretty">
        <header className="flex flex-col gap-3">
          <h1 className="text-4xl leading-[1.08] font-bold tracking-[-0.035em] text-balance sm:text-5xl">
            {t('title')}
          </h1>
          <p className="text-sm text-muted">{t('lastUpdated')}</p>
          <p className="text-lg text-muted">{t('intro')}</p>
        </header>
        {SECTIONS.map((id) => (
          <PolicySection key={id} id={id} />
        ))}
      </article>
    </Container>
  );
}
