"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Footer } from "@/components/footer";
import { GridGlow } from "@/components/grid-glow";
import { MiniGame } from "@/components/mini-game";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import { PRIZE_POOL } from "@/data/competition";
import type { PlayableKey } from "@/data/games";
import { ROBOTS, type Mood, type RobotName } from "@/data/robots";
import { useJamClock } from "@/lib/jam-clock";
import { pointerWithin, prefersReducedMotion, useCountUp } from "@/lib/motion";
import { useAppState } from "@/lib/store";
import "@/styles/home.css";

const FACTS = ["Free to enter", "Any genre", "Any AI tool", "48 hours", "Pan India", "All school classes"];
const tape = [...FACTS, ...FACTS, ...FACTS, ...FACTS];

const SQUAD: { name: RobotName; role: string; bio: string; mood: Mood; over: Mood }[] = [
  {
    name: "PIXI",
    role: "The captain",
    bio: "Waves first, worries later. PIXI gets every new team moving.",
    mood: "happy",
    over: "love",
  },
  {
    name: "BYTE",
    role: "The builder",
    bio: "Quiet, focused, one level ahead. BYTE knows which tool to try next.",
    mood: "open",
    over: "star",
  },
  {
    name: "GLITCH",
    role: "The bug hunter",
    bio: "Breaks things on purpose, so your game does not break by accident.",
    mood: "wink",
    over: "glitch",
  },
  {
    name: "SPARK",
    role: "The idea machine",
    bio: "Eleven ideas before breakfast. Nine of them are games.",
    mood: "star",
    over: "wow",
  },
  {
    name: "TROPHY",
    role: "The cheerleader",
    bio: "Claps for everyone. Keeps the scores, prizes and confetti.",
    mood: "happy",
    over: "star",
  },
];

const SAMPLES: { id: PlayableKey; t: string; d: string; img: string }[] = [
  { id: "dash", t: "Monsoon Dash", d: "Endless runner", img: "/assets/games/monsoon-dash.webp" },
  { id: "flip", t: "Gravity Gully", d: "Flip and dodge", img: "/assets/games/gravity-gully.webp" },
  { id: "catch", t: "Mango Rain", d: "Catch and score", img: "/assets/games/mango-rain.webp" },
];

export function HomePage() {
  const [picked, setPicked] = useState<RobotName>("PIXI");
  const [game, setGame] = useState<PlayableKey>("dash");
  const [prizeSeen, setPrizeSeen] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const prize = useRef<HTMLDivElement>(null);
  const { cells, clockText, clockBtn, clockLabel, preview } = useJamClock(useAppState().organiser.date);
  const money = useCountUp(PRIZE_POOL, 1700, prizeSeen).toLocaleString("en-IN");

  useEffect(() => {
    if (!prize.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setPrizeSeen(true), {
      threshold: 0.4,
    });
    observer.observe(prize.current);
    return () => observer.disconnect();
  }, []);

  const track = (event: React.PointerEvent) => {
    if (!hero.current || prefersReducedMotion()) return;
    const { x, y } = pointerWithin(hero.current, event);
    hero.current.style.setProperty("--mx", x.toFixed(2));
    hero.current.style.setProperty("--my", y.toFixed(2));
  };

  const squad = SQUAD.map((robot) => ({
    ...robot,
    bg: ROBOTS[robot.name].ground,
    on: robot.name === picked,
    cls: robot.name === picked ? "on" : "",
    pick: () => setPicked(robot.name),
  }));
  const picks = SAMPLES.map((sample) => ({
    ...sample,
    on: game === sample.id,
    cls: game === sample.id ? "pk on" : "pk",
    go: () => setGame(sample.id),
  }));

  return (
    <div className="pr pg-home" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header
        ref={hero}
        onPointerMove={track}
        style={{
          position: "relative",
          background: "radial-gradient(60% 70% at 78% 40%, #6a1aa8 0%, #3a1070 42%, #190a2c 100%)",
        }}
      >
        <GridGlow />
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="home" />
        </div>
        <div className="hs">
          <div className="r1">
            <Robot who="BYTE" mood="open" over="star" delay={1} bobbing={false} />
          </div>
          <div className="r2">
            <Robot who="SPARK" mood="star" over="wow" delay={2} />
          </div>
          <div className="r3">
            <Robot who="GLITCH" mood="wink" over="glitch" delay={3} bobbing={false} />
          </div>
          <img className="wp" alt="PIXEL" src="/assets/brand/pixel.webp" />
          <div className="r4">
            <Robot who="TROPHY" mood="happy" over="star" delay={1.5} bobbing={false} />
          </div>
          <img className="wr" alt="RUSH" src="/assets/brand/rush.webp" />
          <div className="r5">
            <Robot who="PIXI" mood="happy" over="love" bobbing={false} />
          </div>
          <div className="tx">
            <h1 className="d">India&apos;s AI Game Development Championship for School Students</h1>
            <div className="row" style={{ marginTop: "22px" }}>
              <Link className="btn nt" href="/register">
                Register free
              </Link>
              <Link className="btn vi nt" href="/how-it-works">
                See how it works
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ position: "relative", paddingTop: "22px", paddingBottom: "34px" }}>
          <div className="strip">
            <div>
              <div className="so" style={{ fontWeight: 600 }}>
                Total prize pool
              </div>
              <div className="d" style={{ fontSize: "54px", color: "#ffc53a", marginTop: "4px" }}>
                ₹5,00,000
              </div>
            </div>
            <p className="lead" style={{ fontSize: "20px" }}>
              Teams of three, any class, anywhere in India. Free to enter, fully online.
            </p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "18px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "8px" }} aria-label={clockLabel} role="img">
                {cells.map((c) => (
                  <div
                    key={c.l}
                    className="nt"
                    style={{
                      "--n": "4px",
                      width: "84px",
                      background: "#0e0518",
                      textAlign: "center",
                      padding: "8px 0 6px",
                    }}
                  >
                    <div className="px" style={{ fontSize: "44px", lineHeight: 1, color: "#35d6ff" }}>
                      {c.v}
                    </div>
                    <div style={{ fontSize: "14px", color: "#d6c9f0", marginTop: "4px" }}>{c.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ flex: "1 1 150px" }}>
                <div style={{ fontWeight: 650, fontSize: "18px", lineHeight: 1.25 }}>{clockText}</div>
                <button type="button" className="lnk" style={{ fontSize: "16px" }} onClick={preview}>
                  {clockBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div
        aria-hidden="true"
        style={{ background: "#ff35c4", color: "#1a0630", overflow: "hidden", padding: "13px 0 10px" }}
      >
        <div
          className="d"
          style={{
            display: "flex",
            width: "max-content",
            fontSize: "25px",
            lineHeight: 1.1,
            animation: "pr-tape 34s linear infinite",
          }}
        >
          {tape.map((t, index) => (
            <span
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "26px",
                paddingRight: "26px",
                whiteSpace: "nowrap",
              }}
            >
              {t}
              <svg width="20" height="20" viewBox="0 0 5 5">
                <path d="M2 0h1v1h1v1h1v1H4v1H3v1H2V4H1V3H0V2h1V1h1z" fill="#1a0630" />
              </svg>
            </span>
          ))}
        </div>
      </div>
      <section style={{ background: "#0e0518", position: "relative" }}>
        <div className="wrap" style={{ paddingTop: "130px", paddingBottom: "130px" }}>
          <h2 className="d say" style={{ maxWidth: "1240px" }}>
            Three friends <img alt="" src="/assets/robots/pixi.webp" />
            <img alt="" src="/assets/robots/spark.webp" />
            <img alt="" src="/assets/robots/glitch.webp" /> One wild idea{" "}
            <img alt="" src="/assets/props/mystery-box.webp" /> Any AI tool{" "}
            <img alt="" src="/assets/props/bolt.webp" /> And{" "}
            <span style={{ color: "#35d6ff" }}>48 hours</span> to make it playable{" "}
            <img alt="" src="/assets/props/controller.webp" />
          </h2>
          <div className="row" style={{ marginTop: "44px", gap: "36px" }}>
            <p className="lead" style={{ maxWidth: "620px" }}>
              You do not need to know how to code. Bring an idea, describe it to an AI tool, test it, fix it,
              and share a game people can really play.
            </p>
            <Link className="lnk" href="/about">
              What the competition is about
            </Link>
          </div>
        </div>
      </section>
      <section style={{ padding: "110px 0 120px" }}>
        <div className="wrap">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "20px",
              marginBottom: "40px",
            }}
          >
            <h2 className="d d2">Meet the squad</h2>
            <p className="lead" style={{ maxWidth: "420px" }}>
              Five robots who stay with you from sign-up to the final score. Tap one to say hello.
            </p>
          </div>
          <div className="sq">
            {squad.map((s) => (
              <button
                key={s.name}
                type="button"
                className={s.cls}
                onClick={s.pick}
                onPointerEnter={s.pick}
                aria-pressed={s.on}
                style={{ background: s.bg }}
              >
                <span className="big" style={{ display: "block" }}>
                  <span className="d nm" style={{ display: "block" }}>
                    {s.name}
                  </span>
                  {s.on && (
                    <>
                      <span className="d" style={{ display: "block", fontSize: "21px", marginTop: "10px" }}>
                        {s.role}
                      </span>
                      <span className="bio" style={{ display: "block" }}>
                        {s.bio}
                      </span>
                    </>
                  )}
                </span>
                <span className="rbx" style={{ display: "block" }}>
                  <Robot who={s.name} mood={s.mood} over={s.over} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="prz" style={{ background: "#3a129e", overflow: "hidden" }}>
        <div className="wrap" style={{ position: "relative", paddingTop: "100px", paddingBottom: "90px" }}>
          <p className="d d3">One prize pool, shared by the winners</p>
          <div
            ref={prize}
            className="d num"
            style={{ margin: "54px 0 0 -8px", color: "#ffc53a" }}
            aria-label="₹5,00,000"
          >
            ₹{money}
          </div>
          <div className="g3 pz" style={{ marginTop: "70px", alignItems: "end" }}>
            <div>
              <p className="lead" style={{ color: "#ffffff", marginBottom: "20px" }}>
                How the pool is divided will be announced together with the competition date.
              </p>
              <Link className="btn gd nt" href="/prizes">
                Explore the prizes
              </Link>
            </div>
            <img
              className="bob pcup"
              alt="A golden trophy cup"
              src="/assets/props/trophy-cup.webp"
              style={{ width: "100%", maxWidth: "440px", justifySelf: "center" }}
            />
            <div
              style={{ background: "#190a2c", borderRadius: "32px", padding: "26px", position: "relative" }}
            >
              <img
                className="spin"
                alt=""
                src="/assets/props/heart.webp"
                style={{ width: "120px", margin: "-84px 0 14px -6px" }}
              />
              <h3 className="d d4">People&apos;s Choice Award</h3>
              <p className="so" style={{ marginTop: "10px" }}>
                A separate award, picked by public voting. Friends, family and players across India decide it.
              </p>
            </div>
          </div>
        </div>
        <img
          className="spin only-l"
          alt=""
          src="/assets/props/coin.webp"
          style={{ position: "absolute", right: "5%", top: "60px", width: "150px" }}
        />
      </section>
      <section style={{ padding: "120px 0", position: "relative" }}>
        <div className="wrap play">
          <div className="nt nt-l" style={{ background: "#8148ff", padding: "16px" }}>
            <MiniGame game={game} />
          </div>
          <div>
            <h2 className="d d2" style={{ fontSize: "clamp(34px, 3.9cqw, 56px)" }}>
              Go on, play one
            </h2>
            <p className="lead" style={{ margin: "16px 0 26px" }}>
              Small demo games in the spirit of what a team could build in 48 hours. Yours can be any genre.
            </p>
            <div style={{ display: "grid", gap: "12px" }}>
              {picks.map((g) => (
                <button key={g.t} type="button" className={g.cls} onClick={g.go} aria-pressed={g.on}>
                  <img alt="" src={g.img} />
                  <span>
                    <b style={{ display: "block", fontSize: "20px", lineHeight: 1.2 }}>{g.t}</b>
                    <span className="so sm">{g.d}</span>
                  </span>
                </button>
              ))}
            </div>
            <Link className="lnk" style={{ marginTop: "20px" }} href="/games">
              Open the game gallery
            </Link>
          </div>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#7ee8ff",
          color: "#1a0630",
          textAlign: "center",
        }}
      >
        <div className="wrap" style={{ paddingTop: "100px" }}>
          <h2 className="d d1">Got a game in your head?</h2>
          <p
            style={{
              fontSize: "23px",
              fontWeight: 550,
              margin: "20px auto 30px",
              maxWidth: "560px",
              lineHeight: 1.35,
            }}
          >
            Grab two friends and save your spot. It is free, and beginners are welcome.
          </p>
          <Link className="btn nt" href="/register">
            Register your team
          </Link>
          <div className="end">
            <div style={{ marginTop: "60px" }}>
              <Robot who="BYTE" mood="focus" over="happy" delay={1} />
            </div>
            <div style={{ marginTop: "24px" }}>
              <Robot who="SPARK" mood="wow" over="star" delay={2} />
            </div>
            <div>
              <Robot who="PIXI" mood="love" over="happy" />
            </div>
            <div style={{ marginTop: "24px" }}>
              <Robot who="GLITCH" mood="glitch" over="wink" delay={3} />
            </div>
            <div style={{ marginTop: "60px" }}>
              <Robot who="TROPHY" mood="star" over="love" delay={1.5} />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
