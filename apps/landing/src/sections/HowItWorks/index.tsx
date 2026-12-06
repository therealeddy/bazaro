import { Container } from '@bazaro/ui';

import { AnimatedSection, SectionHeading } from '../../components';
import { content } from './content';
import { StepCard } from './StepCard';

export function HowItWorks() {
  return (
    <AnimatedSection
      id="como-funciona"
      className="scroll-mt-16 border-y border-line bg-surface py-24"
    >
      <Container>
        <SectionHeading title={content.title} className="in-view:motion-safe:animate-fade-up" />
        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {content.steps.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </ol>
      </Container>
    </AnimatedSection>
  );
}
