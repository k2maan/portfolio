import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { products } from "@/lib/data";

// The link preview, set like the site: the lavender field with the portrait and handle, the name in
// Funnel Display, the role and the count of what I've made on the left; on the right, the four newest
// projects as small cards in their own tints, screenshots cut off at the bottom like the project wall.
// Fonts are the Fontsource WOFF builds of Funnel Display (the image renderer can't read WOFF2).

// The image is drawn at build time from lib/data.ts, so every deploy has the current dots. Link
// previews are cached by the image's address, though, so the address carries a short fingerprint of
// what the image shows: adding a project (or changing one of the four shown) gives it a new address,
// and X, LinkedIn and the rest fetch the new picture instead of reusing the old one. Bump
// DESIGN_VERSION when the image's layout changes or a shown project gets a new screenshot.
const DESIGN_VERSION = 2;

function fingerprint() {
  // Everything the image shows: the count, and the newest four's names, kinds, years and colours
  const shown = products.slice(0, 4).map((p) => `${p.slug}:${p.name}:${p.kind}:${p.year}:${p.tint}`);
  const source = `${DESIGN_VERSION}|${products.length}|${shown.join(",")}`;
  // FNV-1a, enough to tell versions apart
  let hash = 0x811c9dc5;
  for (let i = 0; i < source.length; i++) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export function generateImageMetadata() {
  return [
    {
      id: fingerprint(),
      alt: `Ketuman Vishwakarma, Forward Deployed Engineer at Bluecore. So far: ${products.length} products, the newest ${products
        .slice(0, 4)
        .map((p) => p.name)
        .join(", ")}.`,
      size: { width: 1200, height: 630 },
      contentType: "image/png",
    },
  ];
}

const FIELD = "#d6d8fc";
const INK = "#1f1a26";
const MUTED = "#45417a";

// A project's card colour: its tint mixed into white, as the cards on the site do in light mode
function cardColour(tint: string, amount = 0.44) {
  const n = parseInt(tint.slice(1), 16);
  const mix = (c: number) => Math.round(c * amount + 255 * (1 - amount));
  return `rgb(${mix(n >> 16)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`;
}

export default async function OpengraphImage() {
  const latest = products.slice(0, 4);
  const [bold, semi, portrait, ...shots] = await Promise.all([
    readFile(join(process.cwd(), "lib/fonts/funnel-display-700.woff")),
    readFile(join(process.cwd(), "lib/fonts/funnel-display-600.woff")),
    readFile(join(process.cwd(), "public/portrait-square.jpg")),
    // Screenshots live at public/projects/<slug>.jpg, as every project's does
    ...latest.map((p) => readFile(join(process.cwd(), "public/projects", `${p.slug}.jpg`))),
  ]);
  const photo = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: FIELD,
          color: INK,
          fontFamily: "Funnel Display",
        }}
      >
        {/* Left: who */}
        <div style={{ display: "flex", flexDirection: "column", width: 620, padding: "52px 0 52px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img
              src={photo}
              alt=""
              width={64}
              height={64}
              style={{ borderRadius: 64, border: "2px solid #ffffff" }}
            />
            <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>k2maan</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 40,
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -3.2,
            }}
          >
            <span>Ketuman</span>
            <span>Vishwakarma</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", gap: 10 }}>
            <span style={{ fontSize: 26, fontWeight: 600, color: MUTED }}>Forward Deployed Engineer at Bluecore</span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, fontSize: 26, fontWeight: 600 }}>
              <span style={{ color: MUTED }}>So far:</span>
              <span style={{ borderBottom: `3px dashed ${INK}`, paddingBottom: 2 }}>{products.length} products.</span>
            </div>
          </div>
        </div>

        {/* Right: the four newest projects, two by two, with the same margins as the left column */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            width: 540,
            marginLeft: "auto",
            padding: "52px 52px 0 0",
          }}
        >
          {latest.map((p, i) => (
            <div
              key={p.slug}
              style={{
                display: "flex",
                flexDirection: "column",
                width: 236,
                height: 255,
                overflow: "hidden",
                borderRadius: 14,
                background: cardColour(p.tint),
                padding: "18px 18px 0",
              }}
            >
              <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1.05 }}>{p.name}</span>
              <span style={{ marginTop: 4, fontSize: 15, fontWeight: 600, color: MUTED }}>
                {p.kind}, {p.year}
              </span>
              <img
                src={`data:image/jpeg;base64,${shots[i].toString("base64")}`}
                alt=""
                width={210}
                height={131}
                style={{
                  marginTop: "auto",
                  marginBottom: -24,
                  borderRadius: 8,
                  transform: `rotate(${i % 2 ? 2 : -2}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Funnel Display", data: bold, weight: 700, style: "normal" },
        { name: "Funnel Display", data: semi, weight: 600, style: "normal" },
      ],
    },
  );
}
