import Link from "next/link";
import type { Topic } from "@/lib/topics";

type HeaderProps = {
  topics: readonly Topic[];
};

export function Header({ topics }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 border-b border-teal-900/20 py-4">
      <div className="flex items-center gap-3 text-lg font-bold tracking-tight">
        <svg aria-hidden="true" viewBox="0 0 32 28" className="w-8 fill-teal-800">
          <path d="M1 2Q8 1 15 5V27Q8 23 1 24ZM31 2Q24 1 17 5V27Q24 23 31 24Z" />
          <path className="fill-amber-400" d="M22 2V15L25 12L28 15V1Z" />
        </svg>
        Guia de estudos
      </div>
      <nav
        aria-label="Principal"
        className="flex flex-wrap gap-x-6 font-medium text-teal-800 *:px-1 *:py-3 *:underline-offset-4 *:hover:underline"
      >
        <Link href="/">Início</Link>
        {topics.map(({ title, href }) =>
          href ? (
            <Link key={title} href={href}>
              {title}
            </Link>
          ) : null,
        )}
      </nav>
    </header>
  );
}
