import { useTranslations } from 'next-intl';

import { Container } from '@bazaro/ui';

import { AnimatedSection, SectionHeading } from '../../components';
import { IncludedInAllPlans } from './IncludedInAllPlans';
import { PlanCard, PLANS } from './PlanCard';

export function Pricing() {
  const t = useTranslations('Pricing');

  return (
    <AnimatedSection id="planos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading
          title={t('title')}
          subtitle={t('subtitle')}
          className="mx-auto text-center in-view:motion-safe:animate-fade-up"
        />
        <ul className="mt-16 grid items-start gap-4 md:grid-cols-3">
          {PLANS.map((id, index) => (
            <PlanCard key={id} id={id} index={index} />
          ))}
        </ul>
        <IncludedInAllPlans />
      </Container>
    </AnimatedSection>
  );
}
