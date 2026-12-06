import { site } from '../../config';

export const content = {
  title: 'Venda o que você cria.',
  subtitle: site.description,
  primaryCta: 'Criar minha loja',
  secondaryCta: 'Ver planos',
  perks: ['Comece grátis', 'Sem cartão de crédito'],
  products: [
    {
      id: 'program',
      title: 'Trapaça',
      type: 'Programa (.exe)',
      price: 'R$ 49,90',
      sales: '+12 vendas hoje',
    },
    {
      id: 'ebook',
      title: 'Ebook completo',
      type: 'Ebook',
      price: 'R$ 29,90',
      sales: '+8 vendas hoje',
    },
    {
      id: 'presets',
      title: 'Pack de presets',
      type: 'Presets',
      price: 'US$ 15.00',
      sales: '+5 vendas hoje',
    },
    {
      id: 'spreadsheet',
      title: 'Planilha pronta',
      type: 'Planilha',
      price: 'R$ 19,90',
      sales: '+21 vendas hoje',
    },
  ],
  ideas: {
    title: 'Ideias pra sua loja',
    items: [
      { id: 'ebooks', label: 'Ebooks' },
      { id: 'executables', label: 'Executáveis' },
      { id: 'templates', label: 'Templates' },
      { id: 'presets', label: 'Presets' },
      { id: 'sounds', label: 'Sons' },
      { id: 'spreadsheets', label: 'Planilhas' },
    ],
    more: 'E muito mais',
  },
} as const;

export type Product = (typeof content.products)[number];
export type Idea = (typeof content.ideas.items)[number];
