import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PreferencesScript } from "@/components/PreferencesScript";
import { topics } from "@/lib/topics";
import "./globals.css";

export const metadata: Metadata = {
  title: "React e Next.js na prática | Guia de estudos",
  description:
    "Guia de estudos sobre TypeScript, React com Vite e Next.js, da transformação do código à navegação entre páginas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <PreferencesScript />
      </head>
      <body className="mx-auto flex min-h-dvh max-w-6xl flex-col bg-page px-[min(1.25rem,4vw)] text-ink antialiased sm:px-[min(2.5rem,5vw)]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:max-w-[calc(100vw-1.5rem)] focus:rounded-md focus:border focus:border-line-strong focus:bg-btn-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-btn-primary-text"
        >
          Pular para o conteúdo
        </a>
        <Header topics={topics} />
        <main id="conteudo-principal" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
