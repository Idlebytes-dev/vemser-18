import Link from "next/link";
import { HeaderNav } from "@/components/HeaderNav";
import type { Topic } from "@/lib/topics";

type HeaderProps = {
  topics: readonly Topic[];
};

export function Header({ topics }: HeaderProps) {
  return (
    <header className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-teal-900/20 py-3">
      <Link
        href="/"
        className="inline-flex min-h-11 shrink-0 items-center gap-3 text-lg font-bold tracking-tight text-teal-950 hover:text-teal-800"
      >
        <svg aria-hidden="true" viewBox="0 0 32 28" className="w-8 fill-teal-800">
          <path d="M1 2Q8 1 15 5V27Q8 23 1 24ZM31 2Q24 1 17 5V27Q24 23 31 24Z" />
          <path className="fill-amber-400" d="M22 2V15L25 12L28 15V1Z" />
        </svg>
        Guia de estudos
      </Link>
      <div className="contents lg:flex lg:items-center lg:gap-4">
        <HeaderNav topics={topics} />
      </div>
    </header>
  );
}
