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
      className="mt-10 grid gap-4 border-t border-teal-900/20 pt-6 sm:grid-cols-2"
    >
      <Link
        href={previous.href}
        className="group flex min-h-11 flex-col rounded-lg border border-teal-900/20 px-4 py-3 transition-colors hover:bg-teal-900/5"
      >
        <span className="font-mono text-xs font-semibold text-teal-800 uppercase">
          {previous.label}
        </span>{" "}
        <span className="mt-1 inline-flex items-center gap-2 text-base font-bold text-teal-950 group-hover:text-teal-800">
          <span aria-hidden="true">←</span> {previous.title}
        </span>
      </Link>

      <Link
        href={next.href}
        className="group flex min-h-11 flex-col rounded-lg border border-teal-900/20 px-4 py-3 transition-colors hover:bg-teal-900/5 sm:items-end sm:text-right"
      >
        <span className="font-mono text-xs font-semibold text-teal-800 uppercase">
          {next.label}
        </span>{" "}
        <span className="mt-1 inline-flex items-center gap-2 text-base font-bold text-teal-950 group-hover:text-teal-800">
          {next.title} <span aria-hidden="true">→</span>
        </span>
      </Link>
    </nav>
  );
}
