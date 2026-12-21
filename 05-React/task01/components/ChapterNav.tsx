import Link from "next/link";
import { topics, type TopicHref } from "@/lib/topics";

type ChapterNavProps = {
  currentHref: TopicHref;
};

type Destination = {
  label: string;
  title: string;
  href: string;
};

export function ChapterNav({ currentHref }: ChapterNavProps) {
  const index = topics.findIndex((topic) => topic.href === currentHref);

  const previous: Destination =
    index > 0
      ? {
          label: "Capítulo anterior",
          title: topics[index - 1].title,
          href: topics[index - 1].href,
        }
      : {
          label: "Voltar ao índice",
          title: "Sumário",
          href: "/#sumario",
        };

  const next: Destination =
    index >= 0 && index < topics.length - 1
      ? {
          label: "Próximo capítulo",
          title: topics[index + 1].title,
          href: topics[index + 1].href,
        }
      : {
          label: "Voltar ao índice",
          title: "Sumário",
          href: "/#sumario",
        };

  return (
    <nav
      aria-label="Navegação entre capítulos"
      className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-2"
    >
      <Link
        href={previous.href}
        className="group flex min-h-11 flex-col rounded-lg border border-line-strong bg-surface px-4 py-3 hover:bg-surface-hover"
      >
        <span className="font-mono text-xs font-semibold text-accent uppercase">
          {previous.label}
        </span>{" "}
        <span className="mt-1 inline-flex items-center gap-2 text-base font-bold text-ink group-hover:text-accent">
          <span aria-hidden="true" className="chapter-arrow-back">
            ←
          </span>{" "}
          {previous.title}
        </span>
      </Link>

      <Link
        href={next.href}
        className="group flex min-h-11 flex-col rounded-lg border border-line-strong bg-surface px-4 py-3 hover:bg-surface-hover sm:items-end sm:text-right"
      >
        <span className="font-mono text-xs font-semibold text-accent uppercase">
          {next.label}
        </span>{" "}
        <span className="mt-1 inline-flex items-center gap-2 text-base font-bold text-ink group-hover:text-accent">
          {next.title}{" "}
          <span aria-hidden="true" className="chapter-arrow">
            →
          </span>
        </span>
      </Link>
    </nav>
  );
}
