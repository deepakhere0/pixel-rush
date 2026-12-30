"use client";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/footer";
import { GridGlow } from "@/components/grid-glow";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import "@/styles/about.css";

const ASKS = [
  { id: "rain", t: "Make it rain like July in Mumbai", reply: "Rain added. Maybe puddles next?" },
  { id: "night", t: "Change it to night time", reply: "Night mode is on. The moon looks good." },
  { id: "mango", t: "Add gold coins to collect", reply: "Coins added. Now the player has a goal." },
  { id: "big", t: "Make the hero twice as big", reply: "Bigger hero. Check it still fits the screen." },
  { id: "jump", t: "Let the hero jump really high", reply: "Super jump works. Is it still a challenge?" },
] as const;

const drops = Array.from({ length: 26 }, (_, i) => ({
  x: `${(i * 37) % 100}%`,
  s: `${(0.7 + (i % 5) * 0.12).toFixed(2)}s`,
  d: `${(-(i % 9) * 0.13).toFixed(2)}s`,
}));

const classes = Array.from({ length: 12 }, (_, i) => ({ n: i + 1, h: `${(24 + i * 6.6).toFixed(1)}%` }));

export function AboutPage() {
  const [scene, setScene] = useState({ rain: false, night: false, mango: true, big: false, jump: false });
  const [note, setNote] = useState("Turn instructions on and off to see the scene change.");

  const { rain, night, mango } = scene;
  const sky = night ? "#1b1464" : rain ? "#4d6fd0" : "#6fd3ff";
  const ground = night ? "#0d6b55" : "#1fcf98";
  const size = scene.big ? "420px" : "230px";
  const jump = scene.jump ? "ab-jump 1.3s cubic-bezier(.3,0,.6,1) infinite" : "none";
  const mood = night ? "sleepy" : scene.jump ? "wow" : "star";
  const asks = ASKS.map(({ id, t, reply }) => ({
    t,
    on: scene[id],
    cls: scene[id] ? "say2 on" : "say2",
    go: () => {
      setScene({ ...scene, [id]: !scene[id] });
      setNote(scene[id] ? "Removed. Undo is part of the process too." : reply);
    },
  }));

  return (
    <div className="pr pg-about" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header style={{ position: "relative", background: "#3a129e", overflow: "hidden" }}>
        <GridGlow />
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="about" />
        </div>
        <div className="wrap ab-h" style={{ position: "relative", paddingTop: "60px" }}>
          <div style={{ paddingBottom: "110px" }}>
            <h1 className="d d1" style={{ fontSize: "clamp(42px, 6.1cqw, 90px)" }}>
              Make games with AI. Make them together.
            </h1>
            <p className="lead" style={{ color: "#ffffff", maxWidth: "560px", marginTop: "28px" }}>
              Pixel Rush is a free online championship where school students across India team up, use AI
              tools, and build a playable game in 48 hours.
            </p>
          </div>
          <div className="ab-r">
            <Robot who="PIXI" mood="open" over="love" />
          </div>
        </div>
      </header>
      <section className="wrap" style={{ paddingTop: "120px", paddingBottom: "130px" }}>
        <h2 className="d d2" style={{ maxWidth: "900px", marginBottom: "54px" }}>
          The whole thing in one line
        </h2>
        <div className="eq">
          <div className="o" style={{ background: "#8a0a6b" }}>
            <img alt="" src="/assets/robots/pixi.webp" />
            <b className="d d4">3 students</b>
            <span className="sm" style={{ color: "#ffffff" }}>
              one team
            </span>
          </div>
          <div className="op d" aria-hidden="true">
            +
          </div>
          <div className="o" style={{ background: "#0b4f94" }}>
            <img alt="" src="/assets/props/bolt.webp" />
            <b className="d d4">AI tools</b>
            <span className="sm" style={{ color: "#ffffff" }}>
              any you like
            </span>
          </div>
          <div className="op d" aria-hidden="true">
            +
          </div>
          <div className="o" style={{ background: "#07664f" }}>
            <img alt="" src="/assets/props/mystery-box.webp" />
            <b className="d d4">48 hours</b>
            <span className="sm" style={{ color: "#ffffff" }}>
              fully online
            </span>
          </div>
          <div className="op d" aria-hidden="true">
            =
          </div>
          <div className="o" style={{ background: "#ffc53a", color: "#1a0630" }}>
            <img alt="" src="/assets/props/controller.webp" />
            <b className="d d3">A real game</b>
            <span style={{ fontWeight: 600 }}>any genre, playable by anyone</span>
          </div>
        </div>
      </section>
      <section style={{ background: "#ff35c4", color: "#1a0630" }}>
        <div className="wrap" style={{ paddingTop: "110px", paddingBottom: "120px" }}>
          <div className="g2" style={{ alignItems: "end", marginBottom: "40px" }}>
            <h2 className="d d2">You say it. The game changes.</h2>
            <p style={{ fontSize: "21px", lineHeight: 1.4, fontWeight: 550 }}>
              That is AI game development. You describe what you want, look at what comes back, and keep
              improving it. Try a few instructions.
            </p>
          </div>
          <div className="lab2" style={{ color: "#ffffff" }}>
            <div style={{ padding: "34px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <p className="so" style={{ marginBottom: "6px" }}>
                Tell the AI:
              </p>
              {asks.map((a) => (
                <button key={a.t} type="button" className={a.cls} onClick={a.go} aria-pressed={a.on}>
                  {a.t}
                </button>
              ))}
              <p className="sm mu" style={{ marginTop: "auto", paddingTop: "16px" }}>
                {note}
              </p>
            </div>
            <div className="sc" style={{ background: sky }}>
              {night && (
                <svg
                  viewBox="0 0 800 400"
                  width="100%"
                  aria-hidden="true"
                  style={{ position: "absolute", top: 0, left: 0 }}
                >
                  <path
                    d="M90 60h8v8h-8zM210 130h6v6h-6zM330 50h8v8h-8zM470 110h6v6h-6zM560 40h8v8h-8zM150 200h6v6h-6zM420 190h8v8h-8z"
                    fill="#fff"
                  />
                  <path d="M640 60h60v15h15v60h-15v15h-60v-15h-15v-60h15z" fill="#ffe9a8" />
                </svg>
              )}
              {rain && (
                <>
                  {drops.map((d, index) => (
                    <i
                      key={index}
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: d.x,
                        top: "-60px",
                        width: "5px",
                        height: "26px",
                        background: "#bdeaff",
                        animation: `ab-rain ${d.s} linear ${d.d} infinite`,
                      }}
                    />
                  ))}
                </>
              )}
              {mango && (
                <>
                  <img
                    className="spin"
                    alt=""
                    src="/assets/props/coin.webp"
                    style={{ position: "absolute", left: "12%", top: "34%", width: "84px" }}
                  />
                  <img
                    className="spin"
                    alt=""
                    src="/assets/props/coin.webp"
                    style={{
                      position: "absolute",
                      right: "12%",
                      top: "24%",
                      width: "84px",
                      animationDelay: "-2s",
                    }}
                  />
                  <img
                    className="spin"
                    alt=""
                    src="/assets/props/coin.webp"
                    style={{
                      position: "absolute",
                      right: "24%",
                      top: "52%",
                      width: "60px",
                      animationDelay: "-4s",
                    }}
                  />
                </>
              )}
              <div className="gr" style={{ background: ground }} />
              <div className="hero" style={{ width: size }}>
                <div style={{ animation: jump }}>
                  <Robot who="SPARK" mood={mood} over="wow" bobbing={false} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: "120px" }}>
        <div className="g2" style={{ alignItems: "start" }}>
          <h2 className="d d2">Every class is invited</h2>
          <p className="lead">
            There is no minimum class and no coding test. If you go to school in India, you can take part. New
            to this? Good. Everyone starts somewhere.
          </p>
        </div>
        <div
          className="steps"
          style={{ marginTop: "30px" }}
          role="img"
          aria-label="Classes 1 to 12 shown as rising steps, all eligible"
        >
          {classes.map((c) => (
            <div key={c.n} style={{ height: c.h }}>
              <span className="d" style={{ fontSize: "26px" }}>
                {c.n}
              </span>
            </div>
          ))}
        </div>
      </section>
      <section style={{ background: "#0e0518" }}>
        <div
          className="wrap"
          style={{
            paddingTop: "70px",
            paddingBottom: "70px",
            display: "flex",
            flexWrap: "wrap",
            gap: "26px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <p className="d d3" style={{ maxWidth: "720px" }}>
            Professional game developers judge every submission. The public votes for a separate People&apos;s
            Choice Award.
          </p>
          <div className="row">
            <Link className="btn nt" href="/register">
              Register free
            </Link>
            <Link className="btn vi nt" href="/how-it-works">
              How it works
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
