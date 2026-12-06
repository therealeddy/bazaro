import { MessageCircleQuestion } from 'lucide-react';
import { useTranslations } from 'next-intl';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Container,
} from '@bazaro/ui';

import { AnimatedSection, IconBadge, SectionHeading } from '../../components';
import type { Messages } from '../../i18n';
import { delay } from '../../utils';

const QUESTIONS: (keyof Messages['Faq']['items'])[] = [
  'freeStart',
  'productTypes',
  'payouts',
  'customerAccounts',
  'changePlan',
];

const TIMING = {
  heading: 100,
  questions: { start: 200, step: 80 },
};

export function Faq() {
  const t = useTranslations('Faq');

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
            title={t('title')}
            className="in-view:motion-safe:animate-fade-up"
            style={delay(TIMING.heading)}
          />
        </div>
        <Accordion type="single" collapsible>
          {QUESTIONS.map((id, index) => (
            <AccordionItem
              key={id}
              value={id}
              className="in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.questions.start + index * TIMING.questions.step)}
            >
              <AccordionTrigger>{t(`items.${id}.question`)}</AccordionTrigger>
              <AccordionContent className="overflow-hidden pb-0 data-[state=closed]:motion-safe:animate-accordion-up data-[state=open]:motion-safe:animate-accordion-down">
                <p className="pb-6">{t(`items.${id}.answer`)}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </AnimatedSection>
  );
}
