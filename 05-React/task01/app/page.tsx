import Link from "next/link";
import { BookIllustration } from "@/components/BookIllustration";
import { CodeToggle } from "@/components/CodeToggle";
import { transpilationExample } from "@/lib/codeExamples";
import { topics } from "@/lib/topics";

export default function Home() {
  return (
    <>
      <section className="flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between lg:py-14">
        <div className="max-w-xl">
          <h1 className="wrap-break-word text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-7xl">
            React e Next.js{" "}
            <span className="block font-serif font-normal italic text-accent underline decoration-amber-accent decoration-4 underline-offset-8">
              na prática
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-body">
            Do código à tela, entenda como tipos, componentes e rotas se
            encaixam em uma aplicação web.
          </p>
          <div className="mt-6">
            <Link
              href="/typescript"
              className="group inline-flex min-h-11 items-center gap-2 rounded-md border border-line-strong bg-btn-primary px-5 py-2.5 font-semibold text-btn-primary-text hover:bg-btn-primary-hover"
            >
              Começar por TypeScript
              <span aria-hidden="true" className="chapter-arrow">
                →
              </span>
            </Link>
          </div>
        </div>
        <BookIllustration />
      </section>

      <section
        id="sumario"
        aria-labelledby="sumario-titulo"
        className="scroll-mt-6 border-t border-line py-10 sm:py-12"
      >
        <h2
          id="sumario-titulo"
          className="font-mono text-sm font-semibold tracking-wider text-accent uppercase"
        >
          Sumário
        </h2>
        <ol className="mt-4 divide-y divide-line border-y border-line">
          {topics.map(({ title, question, href }, index) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex w-full items-baseline gap-4 px-2 py-5 hover:bg-surface-hover sm:items-center sm:gap-6"
              >
                <span className="shrink-0 font-mono text-sm font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                <span className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                  <span className="shrink-0 wrap-break-word text-xl font-bold tracking-tight text-ink group-hover:text-accent md:w-48">
                    {title}
                  </span>{" "}
                  <span className="wrap-break-word text-base leading-relaxed text-body">
                    {question}
                  </span>
                </span>{" "}
                <span
                  aria-hidden="true"
                  className="chapter-arrow shrink-0 text-lg font-medium text-accent"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="experimente"
        aria-labelledby="experimente-titulo"
        data-reveal=""
        className="py-10 pb-14 sm:py-12 sm:pb-16"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-mono text-sm font-semibold tracking-wider text-accent uppercase">
              Experimente
            </p>
            <h2
              id="experimente-titulo"
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              O que desaparece?
            </h2>
            <p className="mt-3 leading-7 text-body">
              Alterne entre TypeScript e JavaScript e observe o que o compilador
              remove sem alterar o resultado da função.
            </p>
            <Link
              href="/typescript#demo-transpilacao"
              className="mt-4 inline-flex min-h-11 items-center font-semibold text-link underline decoration-amber-accent decoration-2 underline-offset-4 hover:text-link-hover"
            >
              Ler a explicação completa em TypeScript
            </Link>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <CodeToggle
              typescript={transpilationExample.typescript}
              javascript={transpilationExample.javascript}
            />
          </div>
        </div>
      </section>
    </>
  );
}
