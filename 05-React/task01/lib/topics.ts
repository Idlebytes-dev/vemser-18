export type Topic = {
  title: string;
  description: string;
  href?: string;
};

export const topics: readonly Topic[] = [
  {
    title: "TypeScript",
    href: "/typescript",
    description:
      "As anotações de tipo ajudam a detectar erros e desaparecem quando o código é convertido em JavaScript.",
  },
  {
    title: "React com Vite",
    href: "/react-vite",
    description:
      "O Vite carrega a aplicação, o React DOM exibe a interface e o React Router escolhe a página pela URL.",
  },
  {
    title: "Next.js",
    href: "/nextjs",
    description:
      "O Next.js usa a estrutura de pastas para definir rotas e combina componentes de servidor e de cliente.",
  },
];
