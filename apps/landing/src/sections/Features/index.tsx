import { useTranslations } from 'next-intl';

import { Container } from '@bazaro/ui';

import { AnimatedSection, SectionHeading } from '../../components';
import { FEATURES, FeatureTile } from './FeatureTile';

export function Features() {
  const t = useTranslations('Features');

  return (
    <AnimatedSection id="recursos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading title={t('title')} className="in-view:motion-safe:animate-fade-up" />
        <ul className="mt-16 grid gap-4 lg:grid-cols-3">
          {FEATURES.map((id, index) => (
            <FeatureTile key={id} id={id} index={index} />
          ))}
        </ul>
      </Container>
    </AnimatedSection>
  );
}
