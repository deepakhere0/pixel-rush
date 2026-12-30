"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import "@/styles/grid-glow.css";

const CELL = 72;

/** Where the seven reusable tiles rest before anything moves. */
const TILES = [
  { left: 144, top: 216, background: "#ff35c4", opacity: 0.16 },
  { left: 936, top: 72, background: "#35d6ff", opacity: 0.12 },
  { left: 1224, top: 360, background: "#8148ff", opacity: 0.22 },
  { left: 504, top: 432, background: "#ff35c4", opacity: 0.1 },
  { left: 0, top: 504, background: "#35d6ff", opacity: 0.1 },
  { left: 720, top: 288, background: "#8148ff", opacity: 0.18 },
  { left: 1296, top: 144, background: "#1fe8b0", opacity: 0.1 },
];

/** Pixel grid behind page headers. Tiles light up under the pointer and fade out again. */
export function GridGlow() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = root.current;
    if (!grid) return;
    const tiles = grid.querySelectorAll("i");
    let next = 0;
    let lastCell = "";

    const light = (column: number, row: number, opacity: number) => {
      const cell = `${column}.${row}`;
      if (cell === lastCell) return;
      lastCell = cell;
      const tile = tiles[next++ % tiles.length];
      tile.className = "on";
      tile.style.left = `${column * CELL + 1}px`;
      tile.style.top = `${row * CELL + 1}px`;
      tile.style.opacity = String(opacity);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          tile.className = "";
          tile.style.opacity = "0";
        }),
      );
    };

    const follow = (event: PointerEvent) => {
      if (prefersReducedMotion()) return;
      const box = grid.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (x < 0 || y < 0 || x > box.width || y > box.height) return;
      light(Math.floor(x / CELL), Math.floor(y / CELL), 0.5);
    };
    const twinkle = setInterval(() => {
      if (prefersReducedMotion()) return;
      const pick = (size: number) => Math.floor((Math.random() * size) / CELL);
      light(pick(grid.offsetWidth), pick(Math.min(900, grid.offsetHeight)), 0.24);
    }, 900);

    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      window.removeEventListener("pointermove", follow);
      clearInterval(twinkle);
    };
  }, []);

  return (
    <div
      className="gg"
      ref={root}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, minHeight: "100%", overflow: "hidden", pointerEvents: "none" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(150,110,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(150,110,255,0.15) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {TILES.map((tile) => (
        <i key={tile.left} style={tile} />
      ))}
    </div>
  );
}
