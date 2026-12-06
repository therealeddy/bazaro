export const content = {
  title: 'Do zero às primeiras vendas em três passos',
  stepLabel: (number: number) => `Passo ${number}`,
  steps: [
    {
      id: 'createStore',
      title: 'Crie sua loja',
      description: 'Escolha um nome e sua loja fica pronta na hora.',
    },
    {
      id: 'addProducts',
      title: 'Cadastre seus produtos',
      description: 'Suba os arquivos, defina o preço e ajuste o resto do seu jeito.',
    },
    {
      id: 'sell',
      title: 'Venda e receba',
      description:
        'O cliente paga, recebe o acesso na mesma hora e o dinheiro cai direto na sua conta.',
    },
  ],
} as const;

export type Step = (typeof content.steps)[number];
