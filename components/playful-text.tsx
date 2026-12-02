"use client";

import { useEffect, useRef } from "react";

type Props = {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "span";
  /** Letters can be dragged out of the word; off where the text sits inside a link */
  drag?: boolean;
  className?: string;
  /** Sweep across the letters once, half a second after the page loads, as if a pointer passed over them */
  sweep?: "load";
};

// A heading to play with: the name, and every section heading. Letters near the pointer swell to a
// heavier weight while the far ones thin out, and any letter can be picked up and dragged; let go and
// it springs back into the word. Screen readers get the plain text. Nothing moves until touched.
export default function PlayfulText({ text, id, as: Tag = "h2", className, sweep, drag = true }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const frame = useRef(0);
  const sweeping = useRef(0);
  const words = text.split(" ");

  function calm() {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // Each letter gets how near the pointer is (0 to 1): near letters go a step heavier, lift a hair and
  // take the section's light. Far letters keep the heading's own weight, so nothing ever looks thinner
  // than at rest. With no y, only the horizontal distance counts, so a sweep passes every line at once.
  function shape(x: number, y: number | null) {
    heading.current?.querySelectorAll<HTMLElement>(".name-letter").forEach((letter) => {
      const box = letter.getBoundingClientRect();
      const dx = x - (box.left + box.width / 2);
      const dy = y === null ? 0 : y - (box.top + box.height / 2);
      // The reach scales with the type, so a small heading reacts like the big name
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / (box.height * 2.2));
      const eased = near * near * (3 - 2 * near);
      letter.style.setProperty("--w", String(Math.round(700 + eased * 60)));
      letter.style.setProperty("--n", eased.toFixed(3));
    });
  }

  function swell(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || calm()) return;
    cancelAnimationFrame(sweeping.current);
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => shape(clientX, clientY));
  }

  function rest() {
    cancelAnimationFrame(frame.current);
    heading.current?.querySelectorAll<HTMLElement>(".name-letter").forEach((letter) => {
      letter.style.removeProperty("--w");
      letter.style.removeProperty("--n");
    });
  }

  // The heading's box keeps its resting width, measured once the font is in and again on resize, so
  // letters swelling heavier never push what sits beside it (the portrait, a section lead)
  useEffect(() => {
    const node = heading.current;
    if (!node) return;
    let frame = 0;
    const lock = () => {
      node.style.width = "";
      node.style.width = `${Math.ceil(node.getBoundingClientRect().width)}px`;
    };
    document.fonts.ready.then(lock);
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(lock);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  // On load, a stretch runs across the name once, left to right, then it settles
  useEffect(() => {
    const node = heading.current;
    if (!sweep || !node || calm()) return;
    const wait = window.setTimeout(() => {
      const box = node.getBoundingClientRect();
      const from = box.left - box.width * 0.25;
      const to = box.right + box.width * 0.25;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1600);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        shape(from + (to - from) * eased, null);
        if (t < 1) sweeping.current = requestAnimationFrame(step);
        else rest();
      };
      sweeping.current = requestAnimationFrame(step);
    }, 500);
    return () => {
      window.clearTimeout(wait);
      cancelAnimationFrame(sweeping.current);
    };
    // Runs once, on load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drag a letter anywhere; on release it springs home with a little overshoot
  function grab(e: React.PointerEvent<HTMLSpanElement>) {
    if (calm()) return;
    const letter = e.currentTarget;
    const startX = e.clientX;
    const startY = e.clientY;
    let x = 0;
    let y = 0;
    letter.setPointerCapture(e.pointerId);
    letter.getAnimations().forEach((a) => a.cancel());
    letter.dataset.held = "";

    function move(ev: PointerEvent) {
      x = ev.clientX - startX;
      y = ev.clientY - startY;
      letter.style.translate = `${x}px ${y}px`;
      letter.style.rotate = `${Math.max(-24, Math.min(24, x / 6))}deg`;
    }

    function drop() {
      letter.removeEventListener("pointermove", move);
      letter.removeEventListener("pointerup", drop);
      letter.removeEventListener("pointercancel", drop);
      delete letter.dataset.held;
      const from = { translate: `${x}px ${y}px`, rotate: letter.style.rotate || "0deg" };
      letter.style.translate = "";
      letter.style.rotate = "";
      // A tap with no drag still gets a small hop, so touch screens have something to find
      const moved = Math.hypot(x, y) > 4;
      letter.animate(
        moved
          ? [from, { translate: `${-x * 0.12}px ${-y * 0.12}px`, rotate: "0deg", offset: 0.55 }, { translate: "0px 0px", rotate: "0deg" }]
          : [{ translate: "0 0" }, { translate: "0 -0.18em", offset: 0.4 }, { translate: "0 0" }],
        { duration: moved ? 700 : 380, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );
    }

    letter.addEventListener("pointermove", move);
    letter.addEventListener("pointerup", drop);
    letter.addEventListener("pointercancel", drop);
  }

  return (
    <Tag
      id={id}
      ref={heading}
      className={["playful", className].filter(Boolean).join(" ")}
      aria-label={text}
      onPointerMove={swell}
      onPointerLeave={rest}
    >
      {words.map((word, w) => (
        <span key={w} className="name-word" aria-hidden="true">
          {[...word].map((char, i) => (
            <span key={i} className="name-letter" onPointerDown={drag ? grab : undefined}>
              {char}
            </span>
          ))}
          {/* Keep the space between words, inside the word so the letters stay whole */}
          {w < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
