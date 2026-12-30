"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MiniGame } from "@/components/mini-game";
import { Robot } from "@/components/robot";
import { CRITERIA, totalScore } from "@/data/competition";
import { playableFor } from "@/data/games";
import { allGames } from "@/lib/selectors";
import { saveMarks, setMark, setNote as storeNote, useAppState } from "@/lib/store";
import "@/styles/judge.css";

/** A visitor's own entry has no artwork, so its mascot stands on a coloured ground. */
const OWN_COVER = { objectFit: "contain", background: "#4a1fc0" } as const;
const BLANK = [0, 0, 0, 0];

export function JudgeDashboard({ userName = "Demo Judge" }: { userName?: string }) {
  const state = useAppState();
  const { marks, saved, notes } = state.judging;
  const [current, setCurrent] = useState("Monsoon Dash");
  const [view, setView] = useState<"play" | "vid">("play");
  const [seconds, setSeconds] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setSeconds((now) => (now + 1) % 101), 300);
    return () => clearInterval(timer);
  }, [playing]);

  const entries = allGames(state).map((entry, i) => ({ ...entry, play: playableFor(entry, i) }));
  // Mango Rain is first in this judge's queue; the rest keep their gallery order.
  const queue = [entries[2], entries[0], entries[1], ...entries.slice(3)];
  const entry = queue.find((item) => item.title === current) ?? queue[0];
  const { title: t, about, play: game, cover: img, link } = entry;
  const sub = `by ${entry.team}. ${entry.genre}, ${entry.city}`;

  const total = queue.length;
  const done = queue.filter((item) => saved[item.title]).length;
  const prog = `${done} of ${total} games scored`;
  const donePct = `${(done / total) * 100}%`;
  const list = queue.map((item) => {
    const isSaved = saved[item.title];
    const on = item === entry;
    return {
      t: item.title,
      team: item.team,
      img: item.cover,
      own: Boolean(item.link),
      on,
      cls: `jr${on ? " on" : ""}`,
      s: isSaved ? totalScore(marks[item.title]) : on ? "" : "New",
      c: isSaved ? "#1fe8b0" : "#ffc53a",
      go: () => {
        setCurrent(item.title);
        setSeconds(0);
        setPlaying(false);
      },
    };
  });

  const isPlay = view === "play";
  const isVid = !isPlay;
  const v0 = `btn s nt${isPlay ? "" : " vi"}`;
  const v1 = `btn s nt${isVid ? "" : " vi"}`;
  const showPlay = () => {
    setView("play");
    setPlaying(false);
  };
  const showVid = () => setView("vid");
  const vidL = playing ? "Pause" : "Play video";
  const vp = `${seconds}%`;
  const toggle = () => setPlaying(!playing);

  const mine = marks[t] ?? BLANK;
  const isSaved = Boolean(saved[t]);
  const complete = mine.every(Boolean);
  const score = totalScore(mine);
  const tc = complete ? "#1fe8b0" : "#ffffff";
  const mood = isSaved ? "star" : score > 70 ? "love" : score > 0 ? "happy" : "open";
  const crit = CRITERIA.map((name, k) => ({
    t: name,
    v: mine[k] ? `${mine[k]} / 10` : "Not scored",
    b: Array.from({ length: 10 }, (_, i) => ({
      n: i + 1,
      on: mine[k] === i + 1,
      cls: i < mine[k] ? "on" : "",
      al: `${name}, ${i + 1} out of 10`,
      go: () => setMark(t, k, i + 1),
    })),
  }));
  const note = notes[t] ?? "";
  const setNote = (event: React.ChangeEvent<HTMLTextAreaElement>) => storeNote(t, event.target.value);
  const notReady = !complete || isSaved;
  const saveL = isSaved ? "Score saved" : complete ? "Save score" : "Score all four to save";
  const save = () => saveMarks(t);

  return (
    <div className="pr pg-judge" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header style={{ background: "#0e0518", borderBottom: "1px solid #3a2168" }}>
        <div className="row" style={{ padding: "14px 28px", justifyContent: "space-between" }}>
          <div className="row">
            <Link
              className="d"
              href="/"
              style={{
                fontSize: "22px",
                color: "#ffffff",
                textDecoration: "none",
                minHeight: "44px",
                display: "flex",
                alignItems: "center",
              }}
            >
              PIXEL&nbsp;RUSH
            </Link>
            <span className="chip" style={{ background: "#35d6ff", color: "#0e0518" }}>
              Judge
            </span>
          </div>
          <div className="row" style={{ gap: "20px" }}>
            <span className="so">
              {done} of {total} scored
            </span>
            <div
              style={{
                width: "160px",
                height: "14px",
                background: "#3a2168",
                borderRadius: "999px",
                overflow: "hidden",
              }}
              role="img"
              aria-label={prog}
            >
              <div
                style={{ height: "100%", background: "#1fe8b0", width: donePct, transition: "width .5s" }}
              />
            </div>
            <b>{userName}</b>
          </div>
        </div>
      </header>
      <div className="jd">
        <aside className="li">
          <h2 className="d d4" style={{ padding: "0 10px 14px" }}>
            Assigned to you
          </h2>
          <div className="ls hscroll">
            {list.map((g) => (
              <button key={g.t} type="button" className={g.cls} onClick={g.go} aria-pressed={g.on}>
                <img alt="" src={g.img} style={g.own ? OWN_COVER : undefined} />
                <span style={{ minWidth: 0 }}>
                  <b style={{ display: "block", fontSize: "18px", lineHeight: 1.2 }}>{g.t}</b>
                  <span className="mu sm">{g.team}</span>
                </span>
                <span className="px" style={{ fontSize: "24px", color: g.c }}>
                  {g.s}
                </span>
              </button>
            ))}
          </div>
        </aside>
        <main style={{ padding: "28px 32px 40px", minWidth: 0 }}>
          <div className="row" style={{ justifyContent: "space-between", marginBottom: "18px" }}>
            <div>
              <h1 className="d d3">{t}</h1>
              <p className="so">{sub}</p>
            </div>
            <div className="row" role="group" aria-label="View" style={{ gap: "8px" }}>
              <button type="button" className={v0} style={{ "--n": "4px" }} onClick={showPlay}>
                Play
              </button>
              <button type="button" className={v1} style={{ "--n": "4px" }} onClick={showVid}>
                Demo video
              </button>
            </div>
          </div>
          <div style={{ borderRadius: "20px", overflow: "hidden", background: "#0e0518" }}>
            {isPlay && <MiniGame game={game} />}
            {isVid && (
              <div style={{ position: "relative", aspectRatio: "16/9" }}>
                <img
                  alt=""
                  src={img}
                  style={{ width: "100%", height: "100%", objectFit: "cover", ...(link && OWN_COVER) }}
                />
                <button
                  type="button"
                  className="btn nt"
                  style={{ position: "absolute", left: "24px", bottom: "24px" }}
                  onClick={toggle}
                >
                  {vidL}
                </button>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: "8px",
                    background: "rgba(14,5,24,0.6)",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      background: "#ff35c4",
                      width: vp,
                      transition: "width .3s linear",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
          <div className="g2" style={{ marginTop: "24px", gap: "20px" }}>
            <div className="pan">
              <h3 className="d d4">From the team</h3>
              <p className="so" style={{ marginTop: "8px" }}>
                {about}
              </p>
            </div>
            <div className="pan">
              <h3 className="d d4">Submission check</h3>
              <ul style={{ marginTop: "10px", display: "grid", gap: "8px" }}>
                <li className="row" style={{ justifyContent: "space-between" }}>
                  <span>Game link</span>
                  {link ? (
                    <a className="lnk" href={link} target="_blank" rel="noopener noreferrer">
                      Open game
                    </a>
                  ) : (
                    <span style={{ color: "#1fe8b0", fontWeight: 650 }}>Opens</span>
                  )}
                </li>
                <li className="row" style={{ justifyContent: "space-between" }}>
                  <span>GitHub</span>
                  <span style={{ color: "#1fe8b0", fontWeight: 650 }}>Opens</span>
                </li>
                <li className="row" style={{ justifyContent: "space-between" }}>
                  <span>Demo video</span>
                  <span style={{ color: "#1fe8b0", fontWeight: 650 }}>Opens</span>
                </li>
              </ul>
            </div>
          </div>
        </main>
        <aside
          style={{
            background: "#241040",
            padding: "28px 28px 36px",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          <div
            style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "10px" }}
          >
            <div>
              <h2 className="d d4">Your score</h2>
              <div className="px" style={{ fontSize: "84px", lineHeight: 0.95, color: tc }}>
                {score}
                <span className="mu" style={{ fontSize: "28px" }}>
                  {" "}
                  / 100
                </span>
              </div>
            </div>
            <div style={{ width: "118px", margin: "-10px -8px -8px 0" }}>
              <Robot who="TROPHY" mood={mood} over="love" />
            </div>
          </div>
          {crit.map((c) => (
            <fieldset key={c.t} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
              <legend
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                  fontWeight: 650,
                  marginBottom: "8px",
                }}
              >
                <span>{c.t}</span>
                <span className="so">{c.v}</span>
              </legend>
              <div className="sc3">
                {c.b.map((b) => (
                  <button
                    key={b.n}
                    type="button"
                    className={b.cls}
                    onClick={b.go}
                    aria-label={b.al}
                    aria-pressed={b.on}
                  >
                    {b.n}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="f">
            <label htmlFor="nt">A note for the team</label>
            <textarea
              id="nt"
              className="in"
              rows={3}
              placeholder="One thing you loved, one thing to try next"
              value={note}
              onChange={setNote}
            ></textarea>
            <span className="hint">Students will read this, so keep it kind and useful.</span>
          </div>
          <button type="button" className="btn nt" disabled={notReady} onClick={save}>
            {saveL}
          </button>
          <p className="mu xs">Sample criteria. Final criteria and weights are being decided.</p>
        </aside>
      </div>
    </div>
  );
}
