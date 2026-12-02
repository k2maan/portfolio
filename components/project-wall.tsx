"use client";

import { useRef } from "react";
import Image from "next/image";
import type { Product } from "@/lib/data";
import { ArrowIcon } from "@/components/icons";

// Every project as a card in its own colour, the tint taken from its screenshot. The first four are
// big tiles, the rest small ones, so a new project is still only a data edit. On wide screens a card
// leans toward the pointer and its screenshot rises; on phones the cards are a row you swipe. Only the
// buttons are links: the card itself isn't clickable, so it doesn't show a link pointer.
export default function ProjectWall({ products }: { products: Product[] }) {
  return (
    <ol className="wall">
      {products.map((product, i) => (
        <Card key={product.slug} product={product} big={i < 4} />
      ))}
    </ol>
  );
}

function Card({ product, big }: { product: Product; big: boolean }) {
  const surface = useRef<HTMLElement>(null);
  const frame = useRef(0);
  const [primary, ...others] = product.links;

  // The card itself never moves under the pointer; only its surface leans, a few degrees at most
  function lean(e: React.PointerEvent<HTMLLIElement>) {
    if (e.pointerType !== "mouse" || !matchMedia("(min-width: 960px) and (prefers-reduced-motion: no-preference)").matches) return;
    // Hold the lean while the pointer is on a link, so the button doesn't slide out from under it and
    // flicker between its hover and resting colours
    if ((e.target as Element).closest("a")) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      surface.current?.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
      surface.current?.style.setProperty("--rx", `${(y * -5).toFixed(2)}deg`);
    });
  }

  function settle() {
    cancelAnimationFrame(frame.current);
    surface.current?.style.setProperty("--ry", "0deg");
    surface.current?.style.setProperty("--rx", "0deg");
  }

  return (
    <li
      id={product.slug}
      className="card"
      data-size={big ? "big" : "small"}
      style={{ "--tint": product.tint } as React.CSSProperties}
      onPointerMove={lean}
      onPointerLeave={settle}
    >
      <article className="card-surface" ref={surface}>
        <div className="card-head">
          <h3 className="card-name">{product.name}</h3>
          <p className="card-meta">
            <span>{product.kind}</span>
            <span className="card-year">{product.year}</span>
          </p>
        </div>
        <p className="card-summary">{product.summary}</p>
        <p className="card-links">
          <a className="card-cta" href={primary.href} target="_blank" rel="noopener noreferrer">
            {primary.label}
            <span className="sr-only"> {product.name}</span>
            <ArrowIcon />
          </a>
          {others.map((link) => (
            <a key={link.href} className="card-more" href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </p>
        <div className="card-shot">
          <Image
            src={product.image}
            alt={product.imageAlt}
            sizes={big ? "(min-width: 960px) 600px, 84vw" : "(min-width: 960px) 260px, 84vw"}
            placeholder="blur"
          />
        </div>
      </article>
    </li>
  );
}
