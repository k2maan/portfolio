"use client";

import { useRef } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";

// One highlight slides between the nav links as the pointer moves along them, instead of each link
// lighting up on its own.
export default function SiteNav() {
  const nav = useRef<HTMLElement>(null);

  function follow(e: React.PointerEvent | React.FocusEvent) {
    const target = (e.target as HTMLElement).closest<HTMLElement>("a, button");
    const box = nav.current;
    if (!target || !box) return;
    const highlight = box.querySelector<HTMLElement>(".nav-highlight");
    // Coming from outside the nav, the highlight appears where the pointer is instead of sliding in
    // from wherever it was last
    if (!("hl" in box.dataset) && highlight) highlight.style.transition = "none";
    box.style.setProperty("--hl-x", `${target.offsetLeft}px`);
    box.style.setProperty("--hl-w", `${target.offsetWidth}px`);
    if (highlight?.style.transition) {
      void highlight.offsetWidth;
      highlight.style.transition = "";
    }
    box.dataset.hl = "";
  }

  function leave() {
    if (nav.current) delete nav.current.dataset.hl;
  }

  return (
    <nav aria-label="Main" ref={nav} onPointerOver={follow} onPointerLeave={leave} onFocus={follow} onBlur={leave}>
      <span className="nav-highlight" aria-hidden="true" />
      <Link href="/#projects">Projects</Link>
      <Link href="/#work">Work</Link>
      <Link href="/#contact">Contact</Link>
      <ThemeToggle />
    </nav>
  );
}
