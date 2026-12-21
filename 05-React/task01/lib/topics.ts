export type Topic = {
  readonly title: string;
  readonly question: string;
  readonly href: string;
};

export const topics = [
  {
    title: "TypeScript",
    question: "O que muda quando o código vira JavaScript?",
    href: "/typescript",
  },
  {
    title: "React com Vite",
    question: "Como o React escolhe o que aparece na tela?",
    href: "/react-vite",
  },
  {
    title: "Next.js",
    question: "Como uma pasta vira uma rota?",
    href: "/nextjs",
  },
] as const satisfies readonly Topic[];

export type TopicHref = (typeof topics)[number]["href"];
