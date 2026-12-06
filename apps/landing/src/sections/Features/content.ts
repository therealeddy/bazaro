export const content = {
  title: 'Tudo o que sua loja precisa, sem dor de cabeça',
  items: [
    {
      id: 'storeLink',
      title: 'Link da sua loja',
      description: 'Sua loja ganha um link só dela, com o nome que você escolher.',
    },
    {
      id: 'payment',
      title: 'Pagamento seguro',
      description:
        'O dinheiro das vendas cai direto na sua conta, com pagamento protegido do início ao fim.',
    },
    {
      id: 'delivery',
      title: 'Entrega automática',
      description: 'O download é liberado só pra quem comprou, logo depois do pagamento.',
    },
    {
      id: 'customers',
      title: 'Clientes da sua loja',
      description: 'Quem compra cria conta na sua loja e encontra tudo o que já comprou.',
    },
    {
      id: 'stock',
      title: 'Estoque opcional',
      description:
        'Quer uma edição limitada? Defina quantas unidades vender. Se não, venda à vontade.',
    },
    {
      id: 'currency',
      title: 'Brasil e EUA',
      description: 'Venda em real ou em dólar, pra clientes dos dois países.',
    },
  ],
  url: { store: 'sualoja', domain: '.usebazaro.com' },
  purchases: {
    title: 'Minhas compras',
    items: ['Ebook completo', 'Planilha pronta'],
    download: 'Baixar',
  },
  stock: { product: 'Key vitalícia', remaining: (count: number) => `${count} restantes` },
  currency: { prices: ['R$ 49,90', 'US$ 9.90'] },
} as const;

export type Feature = (typeof content.items)[number];
