import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { topics } from "@/lib/topics";
import "./globals.css";

export const metadata: Metadata = {
  title: "React e Next.js na prática | Guia de estudos",
  description:
    "Guia de estudos sobre TypeScript, React com Vite e Next.js, da transformação do código à navegação entre páginas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className="mx-auto flex min-h-dvh max-w-6xl flex-col bg-stone-50 px-5 text-teal-950 antialiased sm:px-10">
        <Header topics={topics} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
