"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { formatDate } from "@/lib/selectors";

const TBA = ["T", "B", "A"];
const GLYPHS = "0123456789?!";
const JAM_SECONDS = 48 * 60 * 60;

const pad = (n: number) => String(n).padStart(2, "0");
const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const label = (values: string[], units: string[]) => values.map((v, i) => ({ v, l: units[i] }));

/**
 * The home page clock. It reads "T B A" with a slot-machine shuffle until the organisers announce a date,
 * then counts down to it. The preview shows how the 48 hours will tick.
 */
export function useJamClock(date: string) {
  const [letters, setLetters] = useState(TBA);
  const [left, setLeft] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const previewing = left !== null;

  useEffect(() => {
    if (!previewing) return;
    const timer = setInterval(() => setLeft((s) => (s === null ? s : Math.max(0, s - 1))), 1000);
    return () => clearInterval(timer);
  }, [previewing]);

  useEffect(() => {
    if (!date) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [date]);

  useEffect(() => {
    if (previewing || date) return;
    let roll: ReturnType<typeof setInterval> | undefined;
    const timer = setInterval(() => {
      if (prefersReducedMotion()) return;
      let turn = 0;
      clearInterval(roll);
      roll = setInterval(() => {
        turn++;
        if (turn > 9) clearInterval(roll);
        // The letters settle one after another, from left to right.
        setLetters(TBA.map((letter, i) => (turn > 4 + i * 2 ? letter : glyph() + glyph())));
      }, 90);
    }, 5000);
    return () => {
      clearInterval(timer);
      clearInterval(roll);
      setLetters(TBA);
    };
  }, [previewing, date]);

  const preview = () => setLeft(previewing ? null : JAM_SECONDS - 1);
  const clockBtn = previewing ? "Stop the preview" : "Preview the jam clock";

  if (previewing) {
    return {
      cells: label(
        [pad(Math.floor(left / 3600)), pad(Math.floor(left / 60) % 60), pad(left % 60)],
        ["hours", "minutes", "seconds"],
      ),
      clockText: "This is how your 48 hours will tick",
      clockLabel: "Preview of the 48-hour jam clock",
      clockBtn,
      preview,
    };
  }
  if (date) {
    const minutes =
      now === null ? null : Math.max(0, Math.floor((Date.parse(`${date}T00:00:00`) - now) / 60000));
    return {
      cells: label(
        minutes === null
          ? ["--", "--", "--"]
          : [pad(Math.floor(minutes / 1440)), pad(Math.floor(minutes / 60) % 24), pad(minutes % 60)],
        ["days", "hours", "minutes"],
      ),
      clockText: `Starts ${formatDate(date)}`,
      clockLabel: `Countdown to ${formatDate(date)}`,
      clockBtn,
      preview,
    };
  }
  return {
    cells: label(letters, ["days", "hours", "minutes"]),
    clockText: "Start date to be announced",
    clockLabel: "Countdown: date to be announced",
    clockBtn,
    preview,
  };
}
