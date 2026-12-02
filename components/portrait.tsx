"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";

type Props = { src: StaticImageData; alt: string };

// The portrait never moves with the name. With a mouse it leans toward the pointer, the same way the
// project cards do; a click squishes it and throws sparkles from both sides. It's a pointer toy
// rather than a control, and the photo keeps its alt.
export default function Portrait({ src, alt }: Props) {
  // Bumped on every press, so the squish and the sparkles replay each time
  const [pops, setPops] = useState(0);
  // Phones get their own smaller burst that stays on screen; decided at the moment of the press
  const [narrow, setNarrow] = useState(false);
  const face = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);

  function lean(e: React.PointerEvent<HTMLSpanElement>) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      face.current?.style.setProperty("--ry", `${(x * 40).toFixed(2)}deg`);
      face.current?.style.setProperty("--rx", `${(y * -40).toFixed(2)}deg`);
    });
  }

  function settle() {
    cancelAnimationFrame(frame.current);
    face.current?.style.setProperty("--ry", "0deg");
    face.current?.style.setProperty("--rx", "0deg");
  }

  return (
    <span
      className="portrait"
      data-pop={pops % 2 ? "a" : pops ? "b" : undefined}
      // On press rather than click, so a tap on a phone answers the moment the finger lands
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        setNarrow(!matchMedia("(min-width: 860px)").matches);
        setPops((n) => n + 1);
      }}
      onPointerMove={lean}
      onPointerLeave={settle}
    >
      <span className="portrait-face" ref={face}>
        <Image src={src} alt={alt} sizes="(min-width: 860px) 176px, 96px" priority />
      </span>
      {pops > 0 && <Sparkles key={pops} narrow={narrow} />}
    </span>
  );
}

// Four-point sparkles, at fixed positions so every burst looks considered. Each is placed from the
// portrait's centre. Wide screens throw eight out of both sides; phones, where the portrait sits
// against the left edge, throw five smaller ones up and to the right, all inside the screen.
type Spark = { x: number; y: number; s: number; d: number };

const wideSparks: Spark[] = [
  { x: -134, y: -34, s: 1, d: 0 },
  { x: -150, y: 4, s: 0.7, d: 60 },
  { x: -126, y: 38, s: 0.55, d: 120 },
  { x: -112, y: -58, s: 0.45, d: 180 },
  { x: 136, y: -30, s: 0.9, d: 30 },
  { x: 152, y: 10, s: 0.6, d: 90 },
  { x: 124, y: 44, s: 0.75, d: 150 },
  { x: 110, y: -60, s: 0.4, d: 210 },
];

const narrowSparks: Spark[] = [
  { x: 64, y: -34, s: 1, d: 0 },
  { x: 76, y: 6, s: 0.7, d: 50 },
  { x: 58, y: 40, s: 0.6, d: 100 },
  { x: 26, y: -66, s: 0.8, d: 150 },
  { x: -8, y: -70, s: 0.55, d: 200 },
];

function Sparkles({ narrow }: { narrow: boolean }) {
  const sparks = narrow ? narrowSparks : wideSparks;
  return (
    <span className="sparkles" data-narrow={narrow || undefined} aria-hidden="true">
      {sparks.map((p, i) => (
        <svg
          key={i}
          className="sparkle"
          viewBox="0 0 16 16"
          width="18"
          height="18"
          style={
            {
              "--x": `${p.x}px`,
              "--y": `${p.y}px`,
              "--s": p.s,
              "--d": `${p.d}ms`,
            } as React.CSSProperties
          }
        >
          <path d="M8 0c.6 4.2 3.8 7.4 8 8-4.2.6-7.4 3.8-8 8-.6-4.2-3.8-7.4-8-8 4.2-.6 7.4-3.8 8-8Z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}
