"use client";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/footer";
import { GridGlow } from "@/components/grid-glow";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import type { Mood } from "@/data/robots";
import "@/styles/rules.css";

const QUESTIONS = [
  "Are you a school student, in any class?",
  "Do you live in India?",
  "Do you have a team of three?",
];

interface Verdict {
  title: string;
  text: string;
  ground: string;
  mood: Mood;
}

function verdict([student, india, team]: (boolean | null)[]): Verdict {
  if (student === false || india === false) {
    return {
      title: "Not this time",
      text: "Pixel Rush is for students who are in school in India. You can still play and vote for the games.",
      ground: "#ffd6dc",
      mood: "sleepy",
    };
  }
  if (student === null || india === null || team === null) {
    return {
      title: "One more answer",
      text: "Tell us about your team to finish the check.",
      ground: "#e2d6fb",
      mood: "open",
    };
  }
  if (team) {
    return {
      title: "Yes, you can enter",
      text: "You have everything you need. Your team can register right now.",
      ground: "#a6f7dd",
      mood: "star",
    };
  }
  return {
    title: "Yes, once you have a team",
    text: "You need three students. Register now and invite your friends with a team code.",
    ground: "#ffe6a6",
    mood: "wink",
  };
}

export function RulesPage() {
  const [answers, setAnswers] = useState<(boolean | null)[]>([true, true, null]);
  const { title: rt, text: rd, ground: rb, mood } = verdict(answers);
  const answer = (index: number, value: boolean) => () =>
    setAnswers(answers.map((old, i) => (i === index ? value : old)));
  const qs = QUESTIONS.map((t, i) => ({
    t,
    y: answers[i] === true,
    n: answers[i] === false,
    yc: answers[i] === true ? "on" : "",
    nc: answers[i] === false ? "on" : "",
    yes: answer(i, true),
    no: answer(i, false),
  }));

  return (
    <div className="pr pg-rules" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header style={{ position: "relative" }}>
        <GridGlow />
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="rules" />
        </div>
        <div className="wrap rk" style={{ position: "relative", paddingTop: "50px", paddingBottom: "80px" }}>
          <div>
            <h1 className="d d1">Can I enter?</h1>
            <p className="lead" style={{ marginTop: "22px", maxWidth: "460px" }}>
              Probably yes. Answer three questions and GLITCH will check.
            </p>
            <div style={{ width: "380px", maxWidth: "100%", margin: "10px 0 -40px" }}>
              <Robot who="GLITCH" mood={mood} over="glitch" />
            </div>
          </div>
          <div
            className="nt nt-l chk"
            style={{ background: "#ffffff", color: "#1a0630", padding: "40px 44px" }}
          >
            {qs.map((q) => (
              <div key={q.t} className="q">
                <span>{q.t}</span>
                <span className="yn" role="group" aria-label={q.t}>
                  <button type="button" className={q.yc} aria-pressed={q.y} onClick={q.yes}>
                    Yes
                  </button>
                  <button type="button" className={q.nc} aria-pressed={q.n} onClick={q.no}>
                    No
                  </button>
                </span>
              </div>
            ))}
            <div
              aria-live="polite"
              style={{ marginTop: "26px", background: rb, padding: "24px 26px", borderRadius: "18px" }}
            >
              <b className="d d4" style={{ display: "block" }}>
                {rt}
              </b>
              <span style={{ display: "block", marginTop: "8px", fontSize: "18px", lineHeight: 1.4 }}>
                {rd}
              </span>
            </div>
          </div>
        </div>
      </header>
      <section className="wrap" style={{ paddingBottom: "110px" }}>
        <div className="bk nt nt-l">
          <nav aria-label="Rules sections">
            <a href="#who">Who can enter</a>
            <a href="#team">Teams</a>
            <a href="#jam">The Game Jam</a>
            <a href="#make">What to make</a>
            <a href="#send">What to send</a>
            <a href="#judge">Judging</a>
            <a href="#tbc">Being finalised</a>
          </nav>
          <div style={{ padding: "20px clamp(20px, 4cqw, 60px) 40px" }}>
            <div className="rl" id="who">
              <h2 className="d d3">Who can enter</h2>
              <div>
                <p>
                  Students of every school class can take part, from anywhere in India. Registration is free.
                </p>
              </div>
            </div>
            <div className="rl" id="team">
              <h2 className="d d3">Teams</h2>
              <div>
                <p>
                  Each team has three students. Not two, not four. If you have a friend to spare, start a
                  second team.
                </p>
              </div>
            </div>
            <div className="rl" id="jam">
              <h2 className="d d3">The Game Jam</h2>
              <div>
                <p>
                  The jam is online and lasts 48 hours. Everyone builds in the same 48 hours. The competition
                  date will be announced on this website and by email.
                </p>
              </div>
            </div>
            <div className="rl" id="make">
              <h2 className="d d3">What to make</h2>
              <div>
                <p>
                  Any genre of game. A racing game, a quiz, a story, a puzzle, a game about your
                  grandmother&apos;s pickles. You can use any AI tool, and as many as you like.
                </p>
              </div>
            </div>
            <div className="rl" id="send">
              <h2 className="d d3">What to send</h2>
              <div className="sub">
                <div>
                  <img alt="" src="/assets/props/controller.webp" />
                  <b className="d d4">Playable link</b>
                  <p style={{ fontSize: "17px", marginTop: "8px" }}>
                    Opens and plays for anyone who clicks it.
                  </p>
                </div>
                <div>
                  <img alt="" src="/assets/props/mystery-box.webp" />
                  <b className="d d4">GitHub</b>
                  <p style={{ fontSize: "17px", marginTop: "8px" }}>Where your project files live.</p>
                </div>
                <div>
                  <img alt="" src="/assets/props/rocket.webp" />
                  <b className="d d4">Demo video</b>
                  <p style={{ fontSize: "17px", marginTop: "8px" }}>Show your game being played.</p>
                </div>
              </div>
            </div>
            <div className="rl" id="judge">
              <h2 className="d d3">Judging</h2>
              <div>
                <p>
                  Professional game developers judge the submissions. The public also votes, and that vote
                  decides a separate People&apos;s Choice Award.
                </p>
              </div>
            </div>
            <div className="rl" id="tbc">
              <h2 className="d d3">Being finalised</h2>
              <div>
                <p style={{ marginBottom: "12px" }}>
                  These points are not decided yet. We will update this page.
                </p>
                <ul style={{ display: "grid", gap: "8px", listStyle: "square", paddingLeft: "24px" }}>
                  <li>Competition date and registration closing date</li>
                  <li>How the prize pool is divided</li>
                  <li>Judging criteria and their weight</li>
                  <li>Whether team-mates can be from different schools</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row" style={{ justifyContent: "center", marginTop: "50px" }}>
          <Link className="btn nt" href="/register">
            I am in. Register free
          </Link>
          <Link className="lnk" href="/contact">
            I still have a question
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
