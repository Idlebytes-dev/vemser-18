import type { Metadata } from "next";
import Link from "next/link";
import { ChapterNav } from "@/components/ChapterNav";

export const metadata: Metadata = {
  title: "Rotas e componentes no Next.js | Guia de estudos",
  description:
    "Compare o App Router com o Pages Router e veja como o seletor de código deste guia ganha interatividade.",
};

const routes = [
  { url: "/", app: "app/page.tsx", pages: "pages/index.tsx" },
  { url: "/nextjs", app: "app/nextjs/page.tsx", pages: "pages/nextjs.tsx" },
];

const sources = [
  {
    href: "https://nextjs.org/docs/app/getting-started/layouts-and-pages",
    label: "Layouts e páginas no App Router",
  },
  {
    href: "https://nextjs.org/docs/pages/building-your-application/routing/pages-and-layouts",
    label: "Layouts e páginas no Pages Router",
  },
  {
    href: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    label: "Componentes de servidor e de cliente",
  },
];

export default function NextJsPage() {
  return (
    <article className="mx-auto max-w-3xl py-12 leading-7 text-body sm:py-16">
      <p className="font-mono text-sm font-semibold text-accent">
        03 / Next.js
      </p>
      <h1 className="mt-4 wrap-break-word text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Como o Next.js organiza{" "}
        <span className="font-serif font-normal italic text-accent">
          rotas e interatividade?
        </span>
      </h1>

      <section className="mt-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          Qual arquivo atende cada URL?
        </h2>
        <p className="mt-2">
          Este guia usa o <strong className="text-ink">App Router</strong>. Em{" "}
          <code>app/</code>, as pastas correspondem aos segmentos da URL, e{" "}
          <code>page.tsx</code> define a página de cada rota. No{" "}
          <strong className="text-ink">Pages Router</strong>, o caminho do
          arquivo dentro de <code>pages/</code> define a URL, e{" "}
          <code>index.tsx</code> representa a raiz da pasta.
        </p>

        <div
          role="region"
          aria-label="Arquivos equivalentes no App Router e no Pages Router"
          tabIndex={0}
          className="mt-4 overflow-x-auto focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <table className="w-full min-w-72 table-fixed border-collapse border border-line-strong text-left text-sm leading-5">
            <caption className="sr-only">
              Arquivos equivalentes para cada URL nos dois roteadores
            </caption>
            <thead className="bg-table-head-bg text-table-head-text">
              <tr className="[&>th]:wrap-break-word [&>th]:px-2 [&>th]:py-3 sm:[&>th]:px-4">
                <th scope="col" className="w-1/4 sm:w-1/5">
                  URL
                </th>
                <th scope="col">App Router neste guia</th>
                <th scope="col">Exemplo no Pages Router</th>
              </tr>
            </thead>
            <tbody className="bg-surface">
              {routes.map(({ url, app, pages }) => (
                <tr
                  key={url}
                  className="border-b border-line [&>*]:wrap-break-word [&>*]:px-2 [&>*]:py-3 sm:[&>*]:px-4"
                >
                  <th scope="row" className="font-semibold text-ink">
                    <code className="wrap-anywhere">{url}</code>
                  </th>
                  <td>
                    <code className="wrap-anywhere">{app}</code>
                  </td>
                  <td>
                    <code className="wrap-anywhere">{pages}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4">
          O layout raiz, <code>app/layout.tsx</code>, renderiza o cabeçalho e
          o rodapé em todas as rotas do guia. O conteúdo da página entra como{" "}
          <code>children</code> dentro de <code>&lt;main&gt;</code>.
        </p>
      </section>

      <section data-reveal="" className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          Onde a interação acontece?
        </h2>
        <p className="mt-2">
          Páginas e layouts do App Router são{" "}
          <strong className="text-ink">Server Components</strong> por padrão. Em{" "}
          <code>app/typescript/page.tsx</code>, a página monta o texto da lição
          e passa os trechos de código ao seletor nas props{" "}
          <code>typescript</code> e <code>javascript</code>. Como são strings, o
          React consegue serializá-las e enviá-las ao navegador.
        </p>
        <p className="mt-4">
          A diretiva <code>{'"use client"'}</code> em{" "}
          <code className="wrap-anywhere">components/CodeToggle.tsx</code>{" "}
          marca o seletor como um{" "}
          <strong className="text-ink">Client Component</strong>. É ali que{" "}
          <code>useState</code> guarda a linguagem selecionada e{" "}
          <code>onClick</code> atualiza a escolha quando um botão é acionado.
        </p>
        <p className="mt-4">
          Ao abrir a lição de TypeScript diretamente, o HTML inicial já inclui o
          seletor com TypeScript selecionado. Durante a{" "}
          <strong className="text-ink">hidratação</strong>, o React conecta os
          eventos aos botões e usa as duas strings recebidas para que o seletor
          possa alternar o trecho exibido no navegador.
        </p>
        <Link
          href="/typescript#demo-transpilacao"
          className="mt-5 inline-flex min-h-11 items-center rounded-md border border-line-strong bg-btn-primary px-4 py-2 font-semibold text-btn-primary-text underline-offset-4 hover:bg-btn-primary-hover hover:underline"
        >
          Testar o seletor de TypeScript e JavaScript
        </Link>
      </section>

      <section data-reveal="" className="mt-10 border-t border-line pt-6">
        <h2 className="text-xl font-bold text-ink">Fontes</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-link">
          {sources.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-4 hover:text-link-hover"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ChapterNav currentHref="/nextjs" />
    </article>
  );
}
