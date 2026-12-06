import { useTranslations } from 'next-intl';

import { Container } from '@bazaro/ui';

import { AnimatedSection, SectionHeading } from '../../components';
import { StepCard, STEPS } from './components';

export function HowItWorks() {
  const t = useTranslations('HowItWorks');

  return (
    <AnimatedSection
      id="como-funciona"
      className="scroll-mt-16 border-y border-line bg-surface py-24"
    >
      <Container>
        <SectionHeading title={t('title')} className="in-view:motion-safe:animate-fade-up" />
        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {STEPS.map((id, index) => (
            <StepCard key={id} id={id} index={index} />
          ))}
        </ol>
      </Container>
    </AnimatedSection>
  );
}
