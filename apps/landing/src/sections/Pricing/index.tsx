import { Container } from '@bazaro/ui';

import { AnimatedSection, SectionHeading } from '../../components';
import { content } from './content';
import { IncludedInAllPlans } from './IncludedInAllPlans';
import { PlanCard } from './PlanCard';

export function Pricing() {
  return (
    <AnimatedSection id="planos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading
          title={content.title}
          subtitle={content.subtitle}
          className="mx-auto text-center in-view:motion-safe:animate-fade-up"
        />
        <ul className="mt-16 grid items-start gap-4 md:grid-cols-3">
          {content.plans.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} />
          ))}
        </ul>
        <IncludedInAllPlans />
      </Container>
    </AnimatedSection>
  );
}
