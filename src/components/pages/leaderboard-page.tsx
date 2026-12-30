"use client";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import type { Mood, RobotName } from "@/data/robots";
import { standings } from "@/lib/selectors";
import { useAppState } from "@/lib/store";
import "@/styles/leaderboard.css";

const RANK_COLOURS = ["#ffc53a", "#35d6ff", "#ff7ad8"];
const CONFETTI = ["#ff35c4", "#35d6ff", "#ffc53a", "#1fe8b0", "#ffffff"];

const conf = Array.from({ length: 24 }, (_, i) => ({
  x: `${((i * 29.7) % 100).toFixed(1)}%`,
  y: `${(i * 83) % 520}px`,
  w: `${8 + (i % 3) * 5}px`,
  c: CONFETTI[i % 5],
  s: `${6 + (i % 6)}s`,
  d: `${-(i % 11)}s`,
}));

/** Second, first, third: the order the blocks stand in. */
const PODIUM: {
  place: number;
  who: RobotName;
  mood: Mood;
  img: string;
  drop: string;
  dur: string;
  z: number;
}[] = [
  {
    place: 1,
    who: "BYTE",
    mood: "happy",
    img: "/assets/props/podium-2.webp",
    drop: "-34%",
    dur: "1.2s",
    z: 1,
  },
  {
    place: 0,
    who: "TROPHY",
    mood: "star",
    img: "/assets/props/podium-1.webp",
    drop: "-16%",
    dur: "1.5s",
    z: 2,
  },
  { place: 2, who: "PIXI", mood: "open", img: "/assets/props/podium-3.webp", drop: "-50%", dur: "1s", z: 1 },
];

export function LeaderboardPage() {
  const state = useAppState();
  const [by, setBy] = useState<"score" | "hearts">("score");
  const [q, setQuery] = useState("");

  const isJ = by === "score";
  const isP = !isJ;
  const jc = isJ ? "on" : "";
  const pc = isP ? "on" : "";
  const showJ = () => setBy("score");
  const showP = () => setBy("hearts");
  const heading = isJ ? "Rankings by judges" : "Rankings by the public";
  const col = isJ ? "Score" : "Hearts";

  const sorted = standings(state).sort((one, two) => two[by] - one[by]);
  const top = sorted[0][by];
  const pod = PODIUM.map((block) => ({
    ...block,
    team: sorted[block.place].team,
    score: `${sorted[block.place][by].toLocaleString("en-IN")}${isJ ? " / 100" : " hearts"}`,
    alt: `Podium place ${block.place + 1}`,
  }));
  const needle = q.trim().toLowerCase();
  const rows = sorted
    .map((row, i) => ({
      rank: i + 1,
      team: row.team,
      city: row.city,
      game: row.game,
      v: row[by].toLocaleString("en-IN"),
      w: `${Math.round((row[by] / top) * 100)}%`,
      rc: RANK_COLOURS[i] ?? "#ffffff",
    }))
    .filter((row) => `${row.team} ${row.city}`.toLowerCase().includes(needle));
  const none = !rows.length;
  const find = (event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const party = true;

  return (
    <div className="pr pg-board" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header
        style={{
          position: "relative",
          overflow: "hidden",
          background: "radial-gradient(55% 60% at 50% 62%, #b02bd8 0%, #5a1fb8 45%, #2a0f4a 100%)",
        }}
      >
        {party && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "400px",
              bottom: 0,
              overflow: "hidden",
              pointerEvents: "none",
            }}
          >
            {conf.map((c, index) => (
              <i
                key={index}
                style={{
                  position: "absolute",
                  top: 0,
                  left: c.x,
                  width: c.w,
                  height: c.w,
                  background: c.c,
                  transform: `translateY(${c.y})`,
                  animation: `lb-conf ${c.s} linear ${c.d} infinite`,
                }}
              />
            ))}
          </div>
        )}
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="board" />
        </div>
        <div className="wrap" style={{ position: "relative", paddingTop: "40px", textAlign: "center" }}>
          <h1 className="d d1">Top of the block</h1>
          <p className="lead" style={{ margin: "14px auto 26px", color: "#ffffff" }}>
            Sample results, shown for the design. Real scores appear after judging.
          </p>
          <div className="seg" role="group" aria-label="Choose a ranking">
            <button type="button" className={jc} aria-pressed={isJ} onClick={showJ}>
              Judges&apos; scores
            </button>
            <button type="button" className={pc} aria-pressed={isP} onClick={showP}>
              People&apos;s Choice
            </button>
          </div>
        </div>
        <div className="pod" style={{ marginTop: 0 }}>
          {pod.map((p) => (
            <div
              key={p.who}
              className="c"
              style={{
                marginBottom: p.drop,
                animation: `lb-rise ${p.dur} cubic-bezier(.2,.9,.3,1.1) 1`,
                zIndex: p.z,
              }}
            >
              <div className="r">
                <div style={{ textAlign: "center", marginBottom: "-6px" }}>
                  <b
                    className="d"
                    style={{ display: "block", fontSize: "clamp(15px, 1.8cqw, 26px)", lineHeight: 1.1 }}
                  >
                    {p.team}
                  </b>
                  <span className="px" style={{ fontSize: "clamp(18px, 1.9cqw, 28px)", color: "#ffc53a" }}>
                    {p.score}
                  </span>
                </div>
                <Robot who={p.who} mood={p.mood} over="love" bobbing={false} />
              </div>
              <img className="b" alt={p.alt} src={p.img} />
            </div>
          ))}
        </div>
      </header>
      <section className="wrap" style={{ paddingTop: "90px", paddingBottom: "120px" }}>
        <div className="brw">
          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "16px",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <h2 className="d d3">{heading}</h2>
              <div className="f" style={{ flex: "0 1 300px" }}>
                <label
                  htmlFor="find"
                  style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}
                >
                  Find a team
                </label>
                <input
                  id="find"
                  className="in"
                  type="search"
                  placeholder="Find a team or city"
                  value={q}
                  onChange={find}
                />
              </div>
            </div>
            <div className="tbox">
              <table className="t">
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "12%" }}>
                      Rank
                    </th>
                    <th scope="col" style={{ width: "36%" }}>
                      Team
                    </th>
                    <th scope="col" className="lbx" style={{ width: "26%" }}>
                      Game
                    </th>
                    <th scope="col" style={{ width: "26%" }}>
                      {col}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.team}>
                      <td>
                        <span className="px" style={{ fontSize: "26px", color: r.rc }}>
                          {r.rank}
                        </span>
                      </td>
                      <th scope="row">
                        {r.team}
                        <span className="mu" style={{ display: "block", fontSize: "15px", fontWeight: 500 }}>
                          {r.city}
                        </span>
                      </th>
                      <td className="lbx">{r.game}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span
                            style={{
                              flex: "none",
                              width: "52px",
                              fontWeight: 700,
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {r.v}
                          </span>
                          <span style={{ flex: 1 }}>
                            <span className="bar" style={{ display: "block", width: r.w }}></span>
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {none && (
              <p className="lead" style={{ padding: "30px 0" }}>
                No team matches that. Check the spelling, or search by city.
              </p>
            )}
          </div>
          <aside>
            <div className="card" style={{ background: "#8a0a6b" }}>
              <img
                alt=""
                src="/assets/props/heart.webp"
                className="bob"
                style={{ width: "150px", margin: "-80px 0 16px" }}
              />
              <h2 className="d d4">Two winners&apos; lists</h2>
              <p style={{ margin: "12px 0 22px", fontSize: "18px" }}>
                Judges&apos; scores decide the main results. Public hearts decide the People&apos;s Choice
                Award. One never changes the other.
              </p>
              <Link className="btn s wh nt" style={{ "--n": "4px" }} href="/games">
                Play the games
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <Footer />
    </div>
  );
}
