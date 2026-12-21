export type Topic = {
  title: string;
  question: string;
  description: string;
  href: string;
};

export const topics: readonly Topic[] = [
  {
    title: "TypeScript",
    question: "O que muda quando o código vira JavaScript?",
    href: "/typescript",
    description:
      "As anotações de tipo ajudam a detectar erros e desaparecem quando o código é convertido em JavaScript.",
  },
  {
    title: "React com Vite",
    question: "Como o React escolhe o que aparece na tela?",
    href: "/react-vite",
    description:
      "O Vite carrega a aplicação, o React DOM exibe a interface e o React Router escolhe a página pela URL.",
  },
  {
    title: "Next.js",
    question: "Como uma pasta vira uma rota?",
    href: "/nextjs",
    description:
      "O Next.js usa a estrutura de pastas para definir rotas e combina componentes de servidor e de cliente.",
  },
];
