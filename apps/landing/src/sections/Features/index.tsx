import { Container } from '@bazaro/ui';

import { AnimatedSection, SectionHeading } from '../../components';
import { content } from './content';
import { FeatureTile } from './FeatureTile';

export function Features() {
  return (
    <AnimatedSection id="recursos" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeading title={content.title} className="in-view:motion-safe:animate-fade-up" />
        <ul className="mt-16 grid gap-4 lg:grid-cols-3">
          {content.items.map((feature, index) => (
            <FeatureTile key={feature.id} feature={feature} index={index} />
          ))}
        </ul>
      </Container>
    </AnimatedSection>
  );
}
