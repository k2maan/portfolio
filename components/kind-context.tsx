"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/data";

// The intro's lead sentence and the year strip share one idea: which kind of thing is in view.
// The word at the end of the sentence picks a kind, and the strip lights that kind's dots.
type KindState = { kind: string | null; setKind: React.Dispatch<React.SetStateAction<string | null>> };

const KindContext = createContext<KindState>({ kind: null, setKind: () => {} });

export function KindProvider({ children }: { children: React.ReactNode }) {
  const [kind, setKind] = useState<string | null>(null);
  return <KindContext.Provider value={{ kind, setKind }}>{children}</KindContext.Provider>;
}

export function useKind() {
  return useContext(KindContext);
}

// "2 browser games", "1 Chrome extension": names stay capitalised, common words don't
const names: Record<string, [string, string]> = {
  "REST API": ["REST API", "REST APIs"],
  "VS Code theme": ["VS Code theme", "VS Code themes"],
  "Chrome extension": ["Chrome extension", "Chrome extensions"],
};

export function countOf(kind: string, count: number) {
  const [one, many] = names[kind] ?? [kind.charAt(0).toLowerCase() + kind.slice(1), `${kind.charAt(0).toLowerCase()}${kind.slice(1)}s`];
  return `${count} ${count === 1 ? one : many}`;
}

/** Each kind once, most-made first */
export function kindsOf(products: Product[]) {
  const counts = new Map<string, number>();
  products.forEach((p) => counts.set(p.kind, (counts.get(p.kind) ?? 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([kind]) => kind);
}

// Every label sits in the same grid cell, and only the current one shows, so the button is always as
// wide as the longest label. The sentence ends with it, so changing the word never reflows the text
// before it. The full stop lives inside each label, so it always hugs the word.
// Resting the pointer on the word deals the kinds one by one, each dropping in from above; leaving
// puts it back to "products". A click moves on one kind and keeps it there after the pointer leaves.
export function KindWord({ products }: { products: Product[] }) {
  const { kind, setKind } = useKind();
  const kinds = kindsOf(products);
  const options: (string | null)[] = [null, ...kinds];
  const timer = useRef<number | undefined>(undefined);
  // Set once the word first changes, so its drop-in plays from then on but not on load
  const [live, setLive] = useState(false);
  const pinned = useRef(false);

  function step(from: string | null) {
    const at = from ? kinds.indexOf(from) : -1;
    return at + 1 < kinds.length ? kinds[at + 1] : null;
  }

  function next() {
    setLive(true);
    pinned.current = true;
    setKind(step(kind));
  }

  function deal() {
    setLive(true);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setKind((now) => step(now)), 900);
  }

  function stop() {
    window.clearInterval(timer.current);
    if (!pinned.current) setKind(null);
  }

  useEffect(() => () => window.clearInterval(timer.current), []);

  return (
    <button
      type="button"
      className="kind-word"
      data-live={live || undefined}
      onClick={next}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !matchMedia("(prefers-reduced-motion: reduce)").matches) deal();
      }}
      onPointerLeave={stop}
      title="Show another kind of thing I build"
      aria-describedby="kind-hint"
    >
      {options.map((option) => {
        const on = option === kind;
        const label = option
          ? countOf(option, products.filter((p) => p.kind === option).length)
          : `${products.length} products`;
        return (
          // Keyed by visit, so the shown label rolls in each time it comes round
          <span key={on ? `${label}-on` : label} className="kind-option" data-on={on || undefined}>
            <span className="kind-text">{label}</span>.
          </span>
        );
      })}
      <span id="kind-hint" className="sr-only">
        Shows another kind and highlights those projects in the year strip
      </span>
    </button>
  );
}
