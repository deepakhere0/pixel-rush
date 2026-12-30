"use client";

import { useEffect, useRef, useState } from "react";
import type { PlayableKey } from "@/data/games";
import { MINI_GAMES, MiniGameEngine, type GameMode } from "@/lib/mini-game-engine";
import { recordScore } from "@/lib/store";
import "@/styles/mini-game.css";

/** A playable demo game. Switching games starts a fresh stage. */
export function MiniGame({ game }: { game: PlayableKey }) {
  return <Stage key={game} game={game} />;
}

function Stage({ game }: { game: PlayableKey }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const engine = useRef<MiniGameEngine>(null);
  const [{ mode, score }, setStatus] = useState<{ mode: GameMode; score: number }>({
    mode: "idle",
    score: 0,
  });

  useEffect(() => {
    if (!cv.current) return;
    const running = new MiniGameEngine(cv.current, game, (nextMode, nextScore) => {
      setStatus({ mode: nextMode, score: nextScore });
      if (nextMode === "over") recordScore(game, nextScore);
    });
    engine.current = running;
    return () => running.destroy();
  }, [game]);

  const { title, how } = MINI_GAMES[game];
  const aria = `Play ${title}. ${how}`;
  const showCard = mode !== "play";
  const msg = mode === "over" ? `Nice run! You scored ${score}.` : how;
  const cta = mode === "over" ? "Play again" : "Play now";
  const down = (event: React.PointerEvent) => {
    if (!engine.current?.steer(event.clientX)) engine.current?.act();
  };
  const move = (event: React.PointerEvent) => engine.current?.steer(event.clientX);
  const key = (event: React.KeyboardEvent) => {
    if ([" ", "ArrowUp", "Enter"].includes(event.key)) {
      event.preventDefault();
      engine.current?.act();
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      if (engine.current?.nudge(event.key === "ArrowLeft" ? -1 : 1)) event.preventDefault();
    }
  };

  return (
    <div
      className="mg"
      style={{ position: "relative", width: "100%", background: "#0e0518", color: "#ffffff" }}
    >
      <button
        type="button"
        onPointerDown={down}
        onPointerMove={move}
        onKeyDown={key}
        aria-label={aria}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "#1a0b30",
          cursor: "pointer",
          touchAction: "none",
        }}
      >
        <canvas ref={cv} width="1280" height="720"></canvas>
      </button>
      <div
        style={{
          position: "absolute",
          left: "16px",
          right: "16px",
          top: "12px",
          display: "flex",
          justifyContent: "space-between",
          gap: "12px",
          pointerEvents: "none",
        }}
      >
        <span
          className="px"
          style={{
            fontSize: "clamp(22px, 2.3cqw, 32px)",
            background: "rgba(14,5,24,0.72)",
            padding: "2px 12px",
          }}
        >
          {title}
        </span>
        <span
          className="px"
          style={{
            fontSize: "clamp(22px, 2.3cqw, 32px)",
            background: "rgba(14,5,24,0.72)",
            padding: "2px 12px",
            color: "#ffc53a",
          }}
        >
          {score}
        </span>
      </div>
      {showCard && (
        <div
          className="mc"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px 20px",
            background: "rgba(14,5,24,0.86)",
            pointerEvents: "none",
          }}
        >
          <span style={{ fontWeight: 600, lineHeight: 1.25 }}>{msg}</span>
          <span className="btn s nt" style={{ "--n": "4px", pointerEvents: "none" }}>
            {cta}
          </span>
        </div>
      )}
    </div>
  );
}
