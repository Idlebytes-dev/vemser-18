import Link from "next/link";
import { BookIllustration } from "@/components/BookIllustration";
import { topics } from "@/lib/topics";

export default function Home() {
  return (
    <>
      <div className="flex items-center justify-between gap-8 py-12 lg:py-16">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
            React e Next.js{" "}
            <span className="block font-serif font-normal italic text-teal-800">
              na prática
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-700">
            Do código à tela, entenda como tipos, componentes e rotas se
            encaixam em uma aplicação web.
          </p>
        </div>
        <BookIllustration />
      </div>

      <ol className="grid gap-8 pb-14 md:grid-cols-3 lg:gap-12">
        {topics.map(({ title, description, href }, index) => (
          <li key={title}>
            <div
              aria-hidden="true"
              className="flex items-center gap-3 font-mono text-sm font-semibold text-teal-800 after:h-px after:flex-1 after:bg-teal-900/25"
            >
              {String(index + 1).padStart(2, "0")}
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight">
              {href ? (
                <Link
                  href={href}
                  className="underline decoration-teal-600 underline-offset-4 hover:text-teal-800"
                >
                  {title}
                </Link>
              ) : (
                title
              )}
            </h2>
            <p className="mt-2 leading-7 text-slate-700">{description}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
