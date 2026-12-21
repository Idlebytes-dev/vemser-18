import type { Metadata } from "next";
import { ChapterNav } from "@/components/ChapterNav";
import { CodeToggle } from "@/components/CodeToggle";
import { transpilationExample } from "@/lib/codeExamples";

export const metadata: Metadata = {
  title: "De TypeScript para JavaScript | Guia de estudos",
  description:
    "Compare uma função antes e depois da transpilação e veja por que o cálculo continua igual sem as anotações de tipo.",
};

export default function TypeScriptPage() {
  return (
    <article className="mx-auto max-w-3xl py-12 leading-7 text-body sm:py-16">
      <p className="font-mono text-sm font-semibold text-accent">
        01 / TypeScript
      </p>
      <h1 className="mt-4 wrap-break-word text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        O que muda quando TypeScript{" "}
        <span className="font-serif font-normal italic text-accent">
          vira JavaScript?
        </span>
      </h1>
      <p className="mt-6">
        Na <strong className="text-ink">transpilação</strong>, o compilador
        transforma o código TypeScript em JavaScript. Ele remove as anotações de
        tipo e, quando necessário, adapta a sintaxe à versão de JavaScript
        escolhida.
      </p>
      <p className="mt-4">
        A <strong className="text-ink">verificação de tipos</strong> detecta
        erros antes da execução, como passar um texto para uma função que espera
        um número. Com <code>tsc --noEmit</code>, o compilador verifica o código
        sem gerar arquivos JavaScript.
      </p>

      <section
        id="demo-transpilacao"
        data-reveal=""
        className="mt-10 scroll-mt-6"
      >
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          Dobrar um número
        </h2>
        <p className="mt-2 mb-5">
          Alterne entre as linguagens e compare a primeira linha da função.
        </p>
        <CodeToggle
          typescript={transpilationExample.typescript}
          javascript={transpilationExample.javascript}
        />
        <p className="mt-5">
          O primeiro <code>: number</code> indica o tipo do parâmetro{" "}
          <code>valor</code>. O segundo indica o tipo do retorno. Os dois
          desaparecem no JavaScript, mas a operação <code>valor * 2</code> fica.
        </p>
        <p className="mt-3">
          Por isso, nas duas versões, <code>dobrar(3)</code> calcula{" "}
          <code>3 * 2</code> e retorna <strong className="text-ink">6</strong>.
        </p>
      </section>

      <section data-reveal="" className="mt-10 border-t border-line pt-6">
        <h2 className="text-xl font-bold text-ink">Fontes</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-link [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-link-hover">
          <li>
            <a
              href="https://www.typescriptlang.org/docs/handbook/2/basic-types.html#erased-types"
              target="_blank"
              rel="noopener"
            >
              Manual do TypeScript sobre remoção de tipos
            </a>
          </li>
          <li>
            <a
              href="https://www.typescriptlang.org/tsconfig/noEmit.html"
              target="_blank"
              rel="noopener"
            >
              Opção noEmit
            </a>
          </li>
          <li>
            <a
              href={`https://www.typescriptlang.org/play?target=4&alwaysStrict=false#src=${encodeURIComponent(transpilationExample.typescript)}`}
              target="_blank"
              rel="noopener"
            >
              Exemplo no Playground
            </a>
          </li>
        </ul>
      </section>

      <ChapterNav currentHref="/typescript" />
    </article>
  );
}
