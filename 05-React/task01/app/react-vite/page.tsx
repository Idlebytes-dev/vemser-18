import type { Metadata } from "next";
import { ChapterNav } from "@/components/ChapterNav";

export const metadata: Metadata = {
  title: "React com Vite e React Router | Guia de estudos",
  description:
    "Siga o código do HTML até o React DOM e veja como o React Router escolhe o componente para cada URL.",
};

const fileTree = `index.html
└── src/
    ├── main.tsx
    └── App.tsx`;

const html = `<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>`;

const main = `import { createRoot } from "react-dom/client";
import App from "./App";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Elemento #root não encontrado.");
}

createRoot(container).render(<App />);`;

const app = `import {
  BrowserRouter, Link, Route, Routes,
} from "react-router";

function Inicio() {
  return <h1>Início</h1>;
}

function Sobre() {
  return <h1>Sobre</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav aria-label="Principal">
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  );
}`;

const sources = [
  {
    href: "https://vite.dev/guide/",
    label: "Guia do Vite",
  },
  {
    href: "https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts",
    label: "Modelo React com TypeScript do Vite",
  },
  {
    href: "https://react.dev/reference/react-dom/client/createRoot",
    label: "React DOM e createRoot",
  },
  {
    href: "https://reactrouter.com/start/declarative/routing",
    label: "Rotas no modo declarativo",
  },
  {
    href: "https://github.com/remix-run/react-router/releases/tag/react-router@8.5.5",
    label: "Lançamento do React Router 8.5.5",
  },
  {
    href: "https://reacttraining.com/blog/reach-react-router-future",
    label: "Ryan Florence sobre a criação do React Router",
  },
  {
    href: "https://github.com/remix-run/react-router/blob/main/GOVERNANCE.md",
    label: "Governança do React Router",
  },
];

function CodeExample({
  id,
  label,
  code,
}: {
  id: string;
  label: string;
  code: string;
}) {
  return (
    <figure className="mt-4 min-w-0 rounded-lg border border-line-strong bg-code-bg text-code-text">
      <figcaption
        id={id}
        className="border-b border-line-code px-4 py-2 font-mono text-sm font-semibold text-code-accent"
      >
        {label}
      </figcaption>
      <pre
        aria-labelledby={id}
        tabIndex={0}
        className="overflow-x-auto rounded-b-lg p-4 text-sm leading-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus-code"
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}

export default function ReactVitePage() {
  return (
    <article className="mx-auto max-w-3xl py-12 leading-7 text-body sm:py-16">
      <p className="font-mono text-sm font-semibold text-accent">
        02 / React com Vite
      </p>
      <h1 className="mt-4 wrap-break-word text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Como o React chega à tela{" "}
        <span className="font-serif font-normal italic text-accent">
          e escolhe uma página?
        </span>
      </h1>

      <section className="mt-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          Vite serve o HTML e carrega o módulo
        </h2>
        <p className="mt-2">
          Durante o desenvolvimento, o Vite serve o <code>index.html</code>,
          transforma os módulos conforme o navegador os solicita e aplica
          atualizações ao salvar. Para produção, <code>vite build</code> gera
          os arquivos otimizados para publicação em <code>dist/</code> por
          padrão.
        </p>
        <CodeExample id="estrutura" label="Arquivos do exemplo" code={fileTree} />
        <p className="mt-4">
          No HTML, <code>{'id="root"'}</code> identifica o elemento que recebe a
          interface. O script de módulo aponta para <code>src/main.tsx</code>.
        </p>
        <CodeExample id="entrada-html" label="index.html (corpo)" code={html} />
      </section>

      <section data-reveal="" className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          React DOM monta o App
        </h2>
        <p className="mt-2">
          O módulo <code>src/main.tsx</code> importa <code>App</code> de{" "}
          <code>src/App.tsx</code> e encontra o elemento <code>root</code>.
          O React DOM cria uma raiz nesse elemento com <code>createRoot</code>,
          renderiza <code>&lt;App /&gt;</code> e atualiza o DOM quando a
          interface muda.
        </p>
        <CodeExample id="montagem" label="src/main.tsx" code={main} />
      </section>

      <section data-reveal="" className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          React Router escolhe o componente pela URL
        </h2>
        <p className="mt-2">
          Dentro de <code>App</code>, o <code>BrowserRouter</code> acompanha a
          URL do navegador. <code>Routes</code> encontra a rota correspondente.{" "}
          <code>/</code> exibe <code>Inicio</code> e <code>/sobre</code> exibe{" "}
          <code>Sobre</code>. O React DOM aplica ao DOM a interface escolhida
          pelo roteador.
        </p>
        <CodeExample id="rotas" label="src/App.tsx" code={app} />
        <p className="mt-4">
          No exemplo, os links mudam a URL sem recarregar a página. Para abrir{" "}
          <code>/sobre</code> diretamente em produção, o servidor da aplicação
          de exemplo precisa devolver o <code>index.html</code> para esse caminho.
        </p>
        <dl className="mt-5 space-y-3 border-l-2 border-line-strong pl-4">
          <div>
            <dt className="font-semibold text-ink">Versão estável</dt>
            <dd>
              React Router 8.5.5, verificada em{" "}
              <time dateTime="2026-12-20">20 de dezembro de 2026</time>.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Aplicação</dt>
            <dd>
              Roteamento em aplicações React. Neste exemplo, o modo declarativo
              associa os caminhos às telas.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Autoria e manutenção</dt>
            <dd>
              Michael Jackson e Ryan Florence criaram o projeto em 2014.
              Hoje, a equipe do Remix mantém o projeto sob a governança de
              um comitê diretor que avalia propostas da comunidade.
            </dd>
          </div>
        </dl>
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

      <ChapterNav currentHref="/react-vite" />
    </article>
  );
}
