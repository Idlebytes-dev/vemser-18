"use client";

import { useId, useState } from "react";

const languages = ["TypeScript", "JavaScript"] as const;
type Language = (typeof languages)[number];

type CodeToggleProps = {
  typescript: string;
  javascript: string;
};

export function CodeToggle({ typescript, javascript }: CodeToggleProps) {
  const [language, setLanguage] = useState<Language>("TypeScript");
  const labelId = useId();
  const isTypeScript = language === "TypeScript";

  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-code-bg text-code-text">
      <div
        role="group"
        aria-label="Linguagem do exemplo"
        className="flex flex-wrap gap-2 border-b border-line-code p-3"
      >
        {languages.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={language === name}
            onClick={() => setLanguage(name)}
            className="min-h-11 cursor-pointer rounded-md border border-transparent px-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-code aria-pressed:border-line-code aria-pressed:bg-code-active-bg aria-pressed:text-code-active-text"
          >
            {name}
          </button>
        ))}
      </div>
      <p
        id={labelId}
        aria-live="polite"
        className="px-5 pt-4 font-mono text-sm text-code-accent"
      >
        {isTypeScript ? "dobrar.ts" : "dobrar.js"} · {language}
      </p>
      <pre
        aria-labelledby={labelId}
        tabIndex={0}
        className="overflow-x-auto p-5 text-sm leading-7 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus-code sm:text-base"
      >
        <code>{isTypeScript ? typescript : javascript}</code>
      </pre>
    </div>
  );
}
