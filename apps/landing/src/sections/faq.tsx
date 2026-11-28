import { MessageCircleQuestion } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Container,
} from '@bazaro/ui';

import { AnimatedSection, IconBadge, SectionHeading } from '../components';
import { delay } from '../utils';

const faq = {
  title: 'Perguntas frequentes',
  items: [
    {
      question: 'Posso começar sem pagar nada?',
      answer:
        'Sim. No plano Grátis você cria a loja, cadastra até 3 produtos e já pode vender. Quando precisar de mais, é só trocar de plano.',
    },
    {
      question: 'Que tipo de produto posso vender?',
      answer:
        'Qualquer produto digital: ebooks, executáveis, cursos, templates, presets, sons, planilhas e por aí vai.',
    },
    {
      question: 'Como eu recebo o dinheiro das vendas?',
      answer:
        'Por enquanto, os pagamentos passam pelo Stripe e caem direto na sua conta. Em breve você vai poder escolher como quer receber, conectando outras formas de pagamento.',
    },
    {
      question: 'Meus clientes precisam criar uma conta?',
      answer:
        'Sim, uma conta na sua loja. É assim que eles acessam o que compraram sempre que quiserem.',
    },
    {
      question: 'Posso trocar de plano depois?',
      answer: 'Pode, a qualquer momento, pra cima ou pra baixo.',
    },
  ],
};

// Animation timeline in ms: badge, heading, then the questions top to bottom.
const TIMING = {
  heading: 100,
  questions: { start: 200, step: 80 },
};

export function Faq() {
  return (
    <AnimatedSection id="duvidas" className="scroll-mt-16 border-y border-line bg-surface py-24">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div className="flex flex-col gap-6">
          {/* Pops in once, then tilts now and then, like someone raising a hand. */}
          <span className="w-fit in-view:motion-safe:animate-pop">
            <IconBadge
              icon={MessageCircleQuestion}
              tone="rose"
              className="motion-safe:animate-wiggle"
            />
          </span>
          <SectionHeading
            title={faq.title}
            className="in-view:motion-safe:animate-fade-up"
            style={delay(TIMING.heading)}
          />
        </div>
        <Accordion type="single" collapsible>
          {faq.items.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className="in-view:motion-safe:animate-fade-up"
              style={delay(TIMING.questions.start + index * TIMING.questions.step)}
            >
              <AccordionTrigger>{item.question}</AccordionTrigger>
              {/* The answer slides open; the padding sits inside so the height animates cleanly. */}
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
