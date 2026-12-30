"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { PRIZE_POOL } from "@/data/competition";
import { pointerWithin, prefersReducedMotion, useCountUp } from "@/lib/motion";
import "@/styles/prizes.css";

const BOXES = [
  ["Main awards", "Decided by professional game developers"],
  ["The split", "How ₹5,00,000 is shared between winners"],
  ["People's Choice", "Decided by public voting"],
];
const REFUSALS = ["Nice try! Not open yet.", "Something rattled in there.", "TROPHY is guarding this one."];

export function PrizesPage() {
  const money = useCountUp(PRIZE_POOL, 1800).toLocaleString("en-IN");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [shaken, setShaken] = useState({ box: -1, times: 0 });
  const [n, setSent] = useState(0);
  const [hearts, setHearts] = useState<{ id: number; x: string }[]>([]);
  const top = useRef<HTMLElement>(null);

  const track = (event: React.PointerEvent) => {
    if (!top.current || prefersReducedMotion()) return;
    const at = pointerWithin(top.current, event);
    const x = Number(at.x.toFixed(1));
    const y = Number(at.y.toFixed(1));
    if (x !== pointer.x || y !== pointer.y) setPointer({ x, y });
  };
  const drift = (reach: number) =>
    `${(pointer.x * reach).toFixed(0)}px,${(pointer.y * reach * 0.7).toFixed(0)}px`;
  const a = drift(-40);
  const b = drift(-70);
  const c = drift(-22);

  const boxes = BOXES.map(([t, d], i) => {
    const isShaken = shaken.box === i;
    return {
      t,
      d: isShaken ? REFUSALS[(i + shaken.times) % REFUSALS.length] : d,
      // Alternating two equal counts makes the browser replay the shake on every tap.
      anim: isShaken ? `pz-shake .5s ease ${shaken.times % 2 ? "1" : "1.0"}` : "none",
      go: () => {
        setShaken({ box: -1, times: shaken.times });
        setTimeout(() => setShaken({ box: i, times: shaken.times + 1 }), 20);
      },
    };
  });
  const love = () => {
    setSent(n + 1);
    setHearts([...hearts.slice(-6), { id: n + 1, x: `${15 + Math.random() * 65}%` }]);
  };

  return (
    <div className="pr pg-prizes" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header
        ref={top}
        onPointerMove={track}
        style={{
          position: "relative",
          overflow: "hidden",
          background: "radial-gradient(50% 60% at 50% 55%, #7a2bd0 0%, #3a1070 50%, #190a2c 100%)",
        }}
      >
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="prizes" />
        </div>
        <div
          className="wrap"
          style={{ paddingTop: "40px", textAlign: "center", position: "relative", zIndex: 2 }}
        >
          <h1 className="d d2">Total prize pool</h1>
        </div>
        <div className="st">
          <div className="d n" aria-label="₹5,00,000">
            ₹{money}
          </div>
          <img
            className="cn"
            alt=""
            src="/assets/props/coin.webp"
            style={{ left: "5%", bottom: "10%", width: "11%", transform: `translate(${a})` }}
          />
          <img
            className="cn"
            alt=""
            src="/assets/props/coin.webp"
            style={{ right: "7%", bottom: "14%", width: "14%", transform: `translate(${b}) rotate(14deg)` }}
          />
          <img
            className="cn"
            alt=""
            src="/assets/props/coin.webp"
            style={{ left: "21%", bottom: "34%", width: "6%", transform: `translate(${c})` }}
          />
          <img
            className="cn"
            alt=""
            src="/assets/props/coin.webp"
            style={{ right: "25%", bottom: "40%", width: "5%", transform: `translate(${c})` }}
          />
          <img className="cup" alt="A golden trophy cup with a star" src="/assets/props/trophy-cup.webp" />
        </div>
      </header>
      <section className="how">
        <div style={{ background: "#ffc53a", color: "#1a0630" }}>
          <h2 className="d d3">What is confirmed</h2>
          <ul
            style={{
              display: "grid",
              gap: "18px",
              marginTop: "28px",
              fontSize: "22px",
              fontWeight: 600,
              lineHeight: 1.35,
            }}
          >
            <li>A total prize pool of ₹5,00,000</li>
            <li>Professional game developers decide the main results</li>
            <li>A separate People&apos;s Choice Award from public voting</li>
            <li>Free to enter for every team</li>
          </ul>
        </div>
        <div style={{ background: "#0e0518" }}>
          <h2 className="d d3">What is still to be announced</h2>
          <ul
            style={{
              display: "grid",
              gap: "18px",
              marginTop: "28px",
              fontSize: "22px",
              fontWeight: 550,
              lineHeight: 1.35,
              color: "#d6c9f0",
            }}
          >
            <li>How the pool is divided between winners</li>
            <li>What the People&apos;s Choice Award includes</li>
            <li>The competition date</li>
          </ul>
          <Link className="btn nt" style={{ marginTop: "34px" }} href="/register">
            Register to hear first
          </Link>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: "120px", paddingBottom: "120px" }}>
        <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 50px" }}>
          <h2 className="d d2">Three boxes, still locked</h2>
          <p className="lead" style={{ marginTop: "18px" }}>
            Go ahead, give one a shake. The amounts open up when the date is announced.
          </p>
        </div>
        <div className="g3">
          {boxes.map((b) => (
            <button key={b.t} type="button" className="bx" onClick={b.go}>
              <img alt="" src="/assets/props/mystery-box.webp" style={{ animation: b.anim }} />
              <span className="d d3" style={{ display: "block" }}>
                {b.t}
              </span>
              <span className="so" style={{ display: "block", marginTop: "10px", minHeight: "54px" }}>
                {b.d}
              </span>
            </button>
          ))}
        </div>
      </section>
      <section style={{ background: "#8a0a6b", position: "relative", overflow: "hidden" }}>
        <div className="wrap pc" style={{ paddingTop: "90px", paddingBottom: "90px" }}>
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <button
              type="button"
              onClick={love}
              aria-label="Send a practice heart"
              style={{
                position: "relative",
                border: 0,
                background: "none",
                padding: 0,
                width: "100%",
                maxWidth: "440px",
              }}
            >
              {hearts.map((h) => (
                <svg
                  key={h.id}
                  width="46"
                  height="42"
                  viewBox="0 0 7 6"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: h.x,
                    top: "30%",
                    opacity: 0,
                    animation: "pz-fly 1.1s ease-out 1",
                    zIndex: 3,
                  }}
                >
                  <path d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z" fill="#ffffff" />
                </svg>
              ))}
              <img
                className="bob"
                alt="A 3D heart made of pink pixel cubes"
                src="/assets/props/heart.webp"
                style={{ width: "100%" }}
              />
            </button>
          </div>
          <div>
            <h2 className="d d2">People&apos;s Choice Award</h2>
            <p className="lead" style={{ color: "#ffffff", margin: "20px 0 26px" }}>
              Players across India vote for the game they love most. This award is separate from the
              judges&apos; results, so a team can win hearts even if it does not top the scores.
            </p>
            <div className="row">
              <span className="px" style={{ fontSize: "54px", lineHeight: 1, color: "#ffc53a" }}>
                {n}
              </span>
              <span style={{ fontSize: "18px", maxWidth: "240px", lineHeight: 1.3 }}>
                practice hearts sent. Real voting opens after submissions.
              </span>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
