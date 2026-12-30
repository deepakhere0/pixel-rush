"use client";

import { useState } from "react";
import { Robot } from "@/components/robot";
import { ROBOTS, type Mood, type RobotName } from "@/data/robots";
import "@/styles/ds-robots.css";

const SQUAD: { n: RobotName; d: string; c: string; m: Mood; o: Mood }[] = [
  {
    n: "PIXI",
    d: "Captain. Warm, brave, waves at everyone. Pixel-heart antenna.",
    c: "#FF35C4",
    m: "happy",
    o: "love",
  },
  {
    n: "BYTE",
    d: "Builder. Calm and curious. Headphones and a controller.",
    c: "#27B9FF",
    m: "open",
    o: "star",
  },
  {
    n: "GLITCH",
    d: "Bug hunter. Playful, a bit wonky. Bent antennas, loose pixels.",
    c: "#8148FF",
    m: "wink",
    o: "glitch",
  },
  {
    n: "SPARK",
    d: "Idea machine. Always mid-jump. Lightning bolt, tiny fins.",
    c: "#1FE8B0",
    m: "star",
    o: "wow",
  },
  {
    n: "TROPHY",
    d: "Cheerleader. Proud of you. Cup-handle ears and a gold star.",
    c: "#FFB52E",
    m: "happy",
    o: "star",
  },
];
const team = SQUAD.map((robot) => ({ ...robot, bg: ROBOTS[robot.n].ground }));

const USES: Record<Mood, string> = {
  happy: "greeting, resting, good news.",
  open: "listening, asking a question.",
  wink: "a hint, a small joke.",
  star: "a win, a new badge, a new level.",
  love: "thank you, votes, hover.",
  wow: "something is missing, or something is amazing.",
  focus: "building, judging, loading.",
  sleepy: "closed, paused, night time.",
  glitch: "an error on our side. Never the student's mistake.",
};

export function RobotsPage() {
  const [mood, setMood] = useState<Mood>("love");
  const use = USES[mood];
  const moods = (Object.keys(USES) as Mood[]).map((n) => ({
    n,
    on: mood === n,
    cls: mood === n ? "on" : "",
    go: () => setMood(n),
  }));

  return (
    <div className="pr pg-ds-robots" style={{ background: "#190a2c", color: "#ffffff" }}>
      <div className="wrap" style={{ paddingTop: "80px", paddingBottom: "90px" }}>
        <h1 className="d d1">The squad</h1>
        <p className="lead" style={{ margin: "16px 0 50px", maxWidth: "760px" }}>
          Original 3D characters, modelled and rendered for Pixel Rush. They share one body plan. You know
          each one by its headgear, its accent and its mood.
        </p>
        <div className="ln">
          {team.map((r) => (
            <div key={r.n} style={{ background: r.bg }}>
              <Robot who={r.n} mood={r.m} over={r.o} />
              <h2 className="d d4" style={{ marginTop: "10px" }}>
                {r.n}
              </h2>
              <p style={{ marginTop: "8px", lineHeight: 1.35 }}>{r.d}</p>
              <p style={{ marginTop: "12px", fontSize: "16px" }}>Accent {r.c}</p>
            </div>
          ))}
        </div>
        <h2 className="d d2" style={{ margin: "100px 0 14px" }}>
          Nine moods
        </h2>
        <p className="lead" style={{ marginBottom: "28px", maxWidth: "720px" }}>
          The face is a dark glass screen with live LED eyes drawn on top, so any robot can wear any mood.
          Pick one.
        </p>
        <div className="mo" role="group" aria-label="Moods">
          {moods.map((m) => (
            <button key={m.n} type="button" className={m.cls} onClick={m.go} aria-pressed={m.on}>
              {m.n}
            </button>
          ))}
        </div>
        <div className="ln" style={{ marginTop: "20px" }}>
          {team.map((r) => (
            <div key={r.n} style={{ background: "#0e0518", padding: "14px" }}>
              <Robot who={r.n} mood={mood} over={mood} />
            </div>
          ))}
        </div>
        <p className="lead" style={{ marginTop: "20px" }} aria-live="polite">
          <b style={{ color: "#ffffff" }}>{mood}</b>: {use}
        </p>
        <div className="g2" style={{ marginTop: "100px", gap: "60px", alignItems: "center" }}>
          <div>
            <h2 className="d d2">Body plan</h2>
            <dl style={{ marginTop: "24px", display: "grid", gap: "16px" }}>
              <div>
                <dt className="d d4">Head, about half the height</dt>
                <dd className="so">
                  Rounded, never square-jawed. Big head, short body: that is where the cute comes from.
                </dd>
              </div>
              <div>
                <dt className="d d4">Face screen</dt>
                <dd className="so">
                  Dark glass with an accent rim. Eyes glow in a pale tint of the accent. Always a small smile
                  nearby.
                </dd>
              </div>
              <div>
                <dt className="d d4">Chest badge</dt>
                <dd className="so">One pixel icon each: heart, code, glitch, bolt, cup.</dd>
              </div>
              <div>
                <dt className="d d4">Hands and feet</dt>
                <dd className="so">Mitten hands in the accent colour. Small boots with an accent sole.</dd>
              </div>
              <div>
                <dt className="d d4">Material and light</dt>
                <dd className="so">
                  Warm white satin plastic. Soft key light from upper left, cyan rim on the left, magenta rim
                  on the right.
                </dd>
              </div>
            </dl>
          </div>
          <div style={{ background: "#3a129e", borderRadius: "32px", padding: "20px 60px" }}>
            <Robot who="PIXI" mood="open" over="love" />
          </div>
        </div>
        <div className="g2" style={{ marginTop: "100px" }}>
          <div className="card" style={{ background: "#07664f" }}>
            <h2 className="d d3">Do</h2>
            <ul style={{ marginTop: "18px", display: "grid", gap: "12px", fontSize: "19px" }}>
              <li>Give each robot a job on the page: greet, guide, react or celebrate.</li>
              <li>Place them on their dark robot ground or on plum, so the accent shows.</li>
              <li>Let feet stand on something, or let the page edge crop the body.</li>
              <li>Match the mood to the moment. A failed form gets concern, not a grin.</li>
              <li>Keep at least a hand&apos;s width of space around a robot.</li>
            </ul>
          </div>
          <div className="card" style={{ background: "#8a0a6b" }}>
            <h2 className="d d3">Do not</h2>
            <ul style={{ marginTop: "18px", display: "grid", gap: "12px", fontSize: "19px" }}>
              <li>Recolour the white body or swap accents between robots.</li>
              <li>Put a robot on a ground of its own bright accent. Its headgear disappears.</li>
              <li>Add weapons, angry eyes or sharp teeth.</li>
              <li>Call a robot he or she. Use its name.</li>
              <li>Use more than five on screen, or two of the same robot side by side.</li>
            </ul>
          </div>
        </div>
        <div className="card" style={{ marginTop: "32px" }}>
          <h2 className="d d3">For the build</h2>
          <p className="so" style={{ marginTop: "12px", maxWidth: "1000px", fontSize: "19px" }}>
            Each robot is up to three transparent images on one 944 by 960 frame: arm, body, head. The head
            tilts up to 4.5 degrees towards the pointer, the eyes travel up to 15 percent, the arm waves from
            the shoulder, and the eyes are an SVG on top. All of it lives in the Robot component, with these
            settings: who, mood, over (mood on hover), bobbing, follow and delay.
          </p>
        </div>
      </div>
    </div>
  );
}
