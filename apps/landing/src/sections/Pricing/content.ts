export const content = {
  title: 'Um plano pra cada fase da sua loja',
  subtitle: 'Troque de plano quando quiser.',
  currency: 'BRL',
  perMonth: '/mês',
  highlightLabel: 'Mais escolhido',
  plans: [
    {
      id: 'free',
      name: 'Grátis',
      price: 0,
      description: 'Pra testar a ideia e fazer as primeiras vendas.',
      features: ['Até 3 produtos'],
      cta: 'Começar grátis',
      highlighted: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 49,
      description: 'Pra quem já vende e quer crescer.',
      features: ['Tudo do Grátis', 'Até 30 produtos', 'Estoque por produto'],
      cta: 'Assinar o Pro',
      highlighted: true,
    },
    {
      id: 'business',
      name: 'Business',
      price: 149,
      description: 'Pra catálogos grandes e operação séria.',
      features: ['Tudo do Pro', 'Produtos ilimitados', 'Venda em real e dólar'],
      cta: 'Assinar o Business',
      highlighted: false,
    },
  ],
  included: {
    title: 'Todos os planos incluem',
    items: ['Link da loja', 'Pagamento', 'Entrega automática', 'Conta dos clientes'],
  },
} as const;

export type Plan = (typeof content.plans)[number];
