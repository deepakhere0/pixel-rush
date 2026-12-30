"use client";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/footer";
import { GridGlow } from "@/components/grid-glow";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import type { Mood, RobotName } from "@/data/robots";
import "@/styles/how-it-works.css";

interface Level {
  t: string;
  x: number;
  y: number;
  img: string;
  who: RobotName;
  mood: Mood;
  text: string;
  list: string[];
}

const LEVELS: Level[] = [
  {
    t: "Register free",
    x: 6.8,
    y: 78,
    img: "/assets/props/ticket.webp",
    who: "PIXI",
    mood: "happy",
    text: "Sign up on this website. There is no fee at any point.",
    list: [
      "Open to every school class",
      "Open to students from anywhere in India",
      "You only need a team name to begin",
    ],
  },
  {
    t: "Team up",
    x: 25,
    y: 39,
    img: "/assets/props/heart.webp",
    who: "GLITCH",
    mood: "wink",
    text: "Teams have three students. Share your team code and your friends can join from their own home.",
    list: [
      "Exactly three students in a team",
      "One invents, one builds, one tests. Or everyone does everything",
      "Pick a team name you will not regret",
    ],
  },
  {
    t: "Build for 48 hours",
    x: 44.7,
    y: 79.7,
    img: "/assets/props/controller.webp",
    who: "BYTE",
    mood: "focus",
    text: "The Game Jam runs online for 48 hours. Make any kind of game, with any AI tool.",
    list: ["Any genre: racing, puzzle, story, quiz", "Any AI tool is allowed", "Test early, and take breaks"],
  },
  {
    t: "Submit your game",
    x: 64.4,
    y: 36,
    img: "/assets/props/rocket.webp",
    who: "SPARK",
    mood: "wow",
    text: "Send three things before the clock reaches zero.",
    list: ["A playable game link", "Your GitHub link", "A demo video"],
  },
  {
    t: "Judging and voting",
    x: 81.8,
    y: 75,
    img: "/assets/props/medal.webp",
    who: "BYTE",
    mood: "open",
    text: "Professional game developers play and score every submission. The public votes at the same time.",
    list: [
      "Judges decide the main results",
      "Public votes decide the People's Choice Award",
      "The two are counted separately",
    ],
  },
  {
    t: "Winners announced",
    x: 93.2,
    y: 39,
    img: "/assets/props/trophy-cup.webp",
    who: "TROPHY",
    mood: "star",
    text: "The winning teams share a total prize pool of ₹5,00,000.",
    list: [
      "How the pool is divided will be announced",
      "People's Choice is a separate award",
      "Your game stays in the gallery for everyone to play",
    ],
  },
];

/** What a team might be doing until the given hour. */
const PHASES: { until: number; title: string; text: string; mood: Mood }[] = [
  {
    until: 6,
    title: "Dream it up",
    text: "Talk, sketch, and choose the smallest version of your idea that still sounds fun.",
    mood: "happy",
  },
  {
    until: 20,
    title: "Get something moving",
    text: "Ask your AI tool for a first version. Ugly is fine. If a square can jump, you are winning.",
    mood: "focus",
  },
  {
    until: 28,
    title: "Sleep, seriously",
    text: "Good games are made by people who have slept. The bugs will wait for you.",
    mood: "sleepy",
  },
  {
    until: 40,
    title: "Make it fun",
    text: "Add levels, sound and surprises. Ask someone at home to play it and watch their face.",
    mood: "star",
  },
  {
    until: 47,
    title: "Test and record",
    text: "Fix what breaks, then record your demo video. Check that the game link opens on another device.",
    mood: "open",
  },
  {
    until: Infinity,
    title: "Submit and celebrate",
    text: "Game link, GitHub, demo video. Done. Go and tell everyone.",
    mood: "love",
  },
];

export function HowItWorksPage() {
  const [i, setLevel] = useState(0);
  const [hour, setHour] = useState(9);

  const { t: title, who, mood, text, list, x, y } = LEVELS[i];
  const num = i + 1;
  const first = i === 0;
  const tx = `${x}%`;
  const ty = `${y}%`;
  const plen = 1300;
  const nodes = LEVELS.map((level, k) => ({
    t: level.t,
    img: level.img,
    x: `${level.x}%`,
    y: `${level.y}%`,
    on: k === i,
    cls: `nd${k === i ? " on" : k < i ? " done" : ""}`,
    go: () => setLevel(k),
  }));
  const prev = () => setLevel(Math.max(0, i - 1));
  const next = () => setLevel(num % LEVELS.length);
  const nextLabel = num === LEVELS.length ? "Start again" : "Next level";

  const phase = PHASES.find(({ until }) => hour < until)!;
  const { title: ph, text: pt, mood: bm } = phase;
  const pct = `${(hour / 48) * 100}%`;
  const scrub = (event: React.ChangeEvent<HTMLInputElement>) => setHour(Number(event.target.value));

  return (
    <div className="pr pg-how" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header style={{ position: "relative", background: "#1b1464" }}>
        <GridGlow />
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="how" />
        </div>
        <div className="wrap" style={{ position: "relative", paddingTop: "48px", paddingBottom: "70px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <h1 className="d d1" style={{ maxWidth: "900px" }}>
              Six levels to the finish
            </h1>
            <p className="lead" style={{ maxWidth: "360px" }}>
              Tap a level to see what happens there. Dates open once the competition date is announced.
            </p>
          </div>
          <div className="map mt">
            <svg className="path" viewBox="0 0 1320 640" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M90 500C200 500 210 250 330 250S480 510 590 510S740 230 850 230S990 480 1080 480S1190 300 1230 250"
                fill="none"
                stroke="#4a2a80"
                strokeWidth="30"
                strokeLinecap="round"
              />
              <path
                d="M90 500C200 500 210 250 330 250S480 510 590 510S740 230 850 230S990 480 1080 480S1190 300 1230 250"
                fill="none"
                stroke="#35d6ff"
                strokeWidth="8"
                strokeDasharray="2 26"
                strokeLinecap="round"
                pathLength={plen}
              />
            </svg>
            <div className="tok" style={{ left: tx, top: ty }}>
              <Robot who="PIXI" mood={mood} over="love" />
            </div>
            {nodes.map((n) => (
              <button
                key={n.t}
                type="button"
                className={n.cls}
                onClick={n.go}
                aria-pressed={n.on}
                style={{ left: n.x, top: n.y }}
              >
                <span className="ds">
                  <img alt="" src={n.img} />
                </span>
                <span className="nm">{n.t}</span>
              </button>
            ))}
          </div>
        </div>
      </header>
      <section className="wrap" style={{ marginTop: "-20px", position: "relative", zIndex: 2 }}>
        <div className="det nt nt-l" aria-live="polite">
          <div className="rb1">
            <Robot who={who} mood={mood} over="star" />
          </div>
          <div>
            <div className="px" style={{ fontSize: "26px", color: "#a30b7c" }}>
              Level {num} of 6
            </div>
            <h2 className="d d3" style={{ margin: "8px 0 14px" }}>
              {title}
            </h2>
            <p style={{ fontSize: "20px", lineHeight: 1.45 }}>{text}</p>
          </div>
          <div>
            <ul style={{ display: "grid", gap: "14px" }}>
              {list.map((l) => (
                <li key={l} className="ck">
                  <svg width="24" height="24" viewBox="0 0 8 8" aria-hidden="true" style={{ flex: "none" }}>
                    <path d="M0 0h8v8H0z" fill="#1fe8b0" />
                    <path d="M1 4h1v1h1v1h1V5h1V4h1V3h1V2H6v1H5v1H4v1H3V4H2V3H1z" fill="#0e0518" />
                  </svg>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
            <div className="row" style={{ marginTop: "26px" }}>
              <button
                type="button"
                className="btn vi s nt"
                style={{ "--n": "4px" }}
                onClick={prev}
                disabled={first}
              >
                Back
              </button>
              <button type="button" className="btn s nt" style={{ "--n": "4px" }} onClick={next}>
                {nextLabel}
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: "130px", paddingBottom: "130px" }}>
        <div className="hr">
          <div>
            <h2 className="d d2">Drag through the 48 hours</h2>
            <p className="lead" style={{ margin: "18px 0 44px", maxWidth: "540px" }}>
              A suggested plan, not a rule. Every team finds its own rhythm.
            </p>
            <label
              htmlFor="hour"
              className="lab"
              style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}
            >
              <span>Hour</span>
              <span className="px" style={{ fontSize: "30px", color: "#35d6ff" }}>
                {hour} of 48
              </span>
            </label>
            <input
              id="hour"
              className="rng"
              type="range"
              min="0"
              max="48"
              step="1"
              value={hour}
              onChange={scrub}
              style={{ "--p": pct }}
            />
            <h3 className="d d3" style={{ marginTop: "40px" }}>
              {ph}
            </h3>
            <p className="lead" style={{ marginTop: "10px", minHeight: "100px", maxWidth: "560px" }}>
              {pt}
            </p>
          </div>
          <div>
            <Robot who="BYTE" mood={bm} over="happy" />
          </div>
        </div>
      </section>
      <section style={{ background: "#1fe8b0", color: "#0e0518" }}>
        <div
          className="wrap"
          style={{
            paddingTop: "56px",
            paddingBottom: "56px",
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <p className="d d3">Level 1 is open. It takes a few minutes.</p>
          <Link className="btn wh nt" href="/register">
            Register free
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
