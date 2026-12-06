import { MessageCircleQuestion } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Container,
} from '@bazaro/ui';

import { AnimatedSection, IconBadge, SectionHeading } from '../../components';
import { delay } from '../../utils';
import { content } from './content';

const TIMING = {
  heading: 100,
  questions: { start: 200, step: 80 },
};

export function Faq() {
  return (
    <AnimatedSection id="duvidas" className="scroll-mt-16 border-y border-line bg-surface py-24">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div className="flex flex-col gap-6">
          <span className="w-fit in-view:motion-safe:animate-pop">
            <IconBadge
              icon={MessageCircleQuestion}
              tone="danger"
              className="motion-safe:animate-wiggle"
            />
          </span>
          <SectionHeading
            title={content.title}
            className="in-view:motion-safe:animate-fade-up"
            style={delay(TIMING.heading)}
          />
        </div>
        <Accordion type="single" collapsible>
          {content.items.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className="in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.questions.start + index * TIMING.questions.step)}
            >
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent className="overflow-hidden pb-0 data-[state=closed]:motion-safe:animate-accordion-up data-[state=open]:motion-safe:animate-accordion-down">
                <p className="pb-6">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </AnimatedSection>
  );
}
