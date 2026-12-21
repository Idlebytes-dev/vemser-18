"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";
import { PREFERENCES_INIT_SCRIPT } from "@/lib/preferences";

export function PreferencesScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) {
      return null;
    }
    inserted.current = true;
    return (
      <script
        dangerouslySetInnerHTML={{ __html: PREFERENCES_INIT_SCRIPT }}
      />
    );
  });

  return null;
}
