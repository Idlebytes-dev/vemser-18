import Link from "next/link";
import { HeaderNav } from "@/components/HeaderNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Topic } from "@/lib/topics";

type HeaderProps = {
  topics: readonly Topic[];
};

export function Header({ topics }: HeaderProps) {
  return (
    <header className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line py-3">
      <Link
        href="/"
        className="inline-flex min-h-11 shrink-0 items-center gap-3 text-lg font-bold tracking-tight text-ink hover:text-accent"
      >
        <svg aria-hidden="true" viewBox="0 0 32 28" className="w-8 fill-accent">
          <path d="M1 2Q8 1 15 5V27Q8 23 1 24ZM31 2Q24 1 17 5V27Q24 23 31 24Z" />
          <path className="fill-amber-accent" d="M22 2V15L25 12L28 15V1Z" />
        </svg>
        Guia de estudos
      </Link>
      <HeaderNav topics={topics} />
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}
