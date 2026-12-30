"use client";

import { useState } from "react";
import { Nav } from "@/components/nav";
import "@/styles/ds-components.css";

export function ComponentsPage() {
  const [on, setOn] = useState(true);
  const [tab, setTab] = useState<"judges" | "public">("judges");
  const tg = `tg${on ? " on" : ""}`;
  const flip = () => setOn(!on);
  const j = tab === "judges" ? "on" : "";
  const p = tab === "public" ? "on" : "";
  const setJ = () => setTab("judges");
  const setP = () => setTab("public");

  return (
    <div className="pr pg-ds-components" style={{ background: "#190a2c", color: "#ffffff" }}>
      <div className="wrap" style={{ paddingTop: "80px", paddingBottom: "60px" }}>
        <h1 className="d d1">Components</h1>
        <p className="lead" style={{ margin: "16px 0 30px", maxWidth: "700px" }}>
          All live. Hover, press, tab through and type.
        </p>
        <section className="b">
          <h2 className="d d3">Buttons</h2>
          <div className="row" style={{ alignItems: "flex-start", gap: "26px" }}>
            <div>
              <button type="button" className="btn nt">
                Register free
              </button>
              <p className="cap">Main, one per view</p>
            </div>
            <div>
              <button type="button" className="btn vi nt">
                See how it works
              </button>
              <p className="cap">Quiet</p>
            </div>
            <div>
              <button type="button" className="btn gd nt">
                Claim 80 XP
              </button>
              <p className="cap">Reward</p>
            </div>
            <div>
              <button type="button" className="btn cy nt">
                Save draft
              </button>
              <p className="cap">Tool</p>
            </div>
            <div>
              <button type="button" className="btn wh nt">
                Play the games
              </button>
              <p className="cap">On bright grounds</p>
            </div>
            <div>
              <button type="button" className="btn nt" disabled={true}>
                Not yet
              </button>
              <p className="cap">Disabled</p>
            </div>
          </div>
          <div className="row" style={{ alignItems: "flex-start", gap: "26px", marginTop: "26px" }}>
            <div>
              <button type="button" className="btn nt" style={{ filter: "brightness(1.12)" }}>
                Register free
              </button>
              <p className="cap">Hover</p>
            </div>
            <div>
              <button
                type="button"
                className="btn nt"
                style={{ paddingTop: "12px", paddingBottom: "4px", boxShadow: "none" }}
              >
                Register free
              </button>
              <p className="cap">Pressed</p>
            </div>
            <div style={{ padding: "0 4px" }}>
              <button
                type="button"
                className="btn"
                style={{ outline: "3px solid #35d6ff", outlineOffset: "3px" }}
              >
                Register free
              </button>
              <p className="cap">Keyboard focus</p>
            </div>
            <div>
              <button type="button" className="btn nt">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    fill="none"
                    stroke="#1a0630"
                    strokeWidth="4"
                    strokeDasharray="38 20"
                  >
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 12 12"
                      to="360 12 12"
                      dur="0.9s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </svg>
                Saving
              </button>
              <p className="cap">Loading</p>
            </div>
            <div>
              <button type="button" className="btn s nt" style={{ "--n": "4px" }}>
                Small, 48px
              </button>
              <p className="cap">Inside cards</p>
            </div>
            <div>
              <button type="button" className="lnk">
                A text link
              </button>
              <p className="cap">Third choice</p>
            </div>
          </div>
        </section>
        <section className="b">
          <h2 className="d d3">Form controls</h2>
          <div className="g3">
            <div className="f">
              <label htmlFor="a1">Resting</label>
              <input id="a1" className="in" placeholder="Team name" />
            </div>
            <div className="f">
              <label htmlFor="a2">Focused</label>
              <input
                id="a2"
                className="in"
                value="Chai Cod"
                style={{ borderColor: "#35d6ff", boxShadow: "0 0 0 4px rgba(53,214,255,0.22)" }}
              />
            </div>
            <div className="f">
              <label htmlFor="a3">Correct</label>
              <input id="a3" className="in ok" value="Chai Coders" />
              <span className="hint" style={{ color: "#1fe8b0" }}>
                Great name.
              </span>
            </div>
            <div className="f">
              <label htmlFor="a4">Error</label>
              <input id="a4" className="in bad" value="ananya@school" />
              <span className="err">That email does not look complete. Check for an @ and a dot.</span>
            </div>
            <div className="f">
              <label htmlFor="a5">Choice</label>
              <select id="a5" className="in">
                <option>Class 8</option>
                <option>Class 9</option>
              </select>
            </div>
            <div className="f">
              <label htmlFor="a6">Disabled</label>
              <input
                id="a6"
                className="in"
                value="Opens with the jam"
                disabled={true}
                style={{ opacity: 0.65 }}
              />
            </div>
          </div>
          <div className="row" style={{ gap: "44px", marginTop: "34px" }}>
            <div className="row">
              <button
                type="button"
                className={tg}
                role="switch"
                aria-checked={on}
                aria-label="Email updates"
                onClick={flip}
              >
                <i />
              </button>
              <span>Email updates</span>
            </div>
            <div className="sg">
              <button type="button" className={j} onClick={setJ}>
                Judges&apos; scores
              </button>
              <button type="button" className={p} onClick={setP}>
                People&apos;s Choice
              </button>
            </div>
            <div className="row" style={{ gap: "10px" }}>
              <span className="chip" style={{ background: "#1fe8b0", color: "#0e0518" }}>
                <i />
                Ready
              </span>
              <span className="chip" style={{ background: "#ffc53a", color: "#0e0518" }}>
                <i />
                Needs a check
              </span>
              <span className="chip" style={{ background: "#ff6b7d", color: "#0e0518" }}>
                <i />
                Incomplete
              </span>
              <span className="chip">
                <i />
                Draft
              </span>
            </div>
          </div>
        </section>
        <section className="b">
          <h2 className="d d3">Navigation</h2>
          <div style={{ background: "#3a129e", borderRadius: "24px" }}>
            <Nav active="prizes" />
          </div>
          <p className="cap" style={{ textAlign: "left" }}>
            Desktop. Cyan line on hover, magenta line on the current page.
          </p>
          <div style={{ background: "#3a129e", borderRadius: "24px", width: "390px", marginTop: "20px" }}>
            <Nav />
          </div>
          <p className="cap" style={{ textAlign: "left" }}>
            Mobile and tablet. Opens a full list.
          </p>
        </section>
        <section className="b">
          <h2 className="d d3">Cards</h2>
          <div className="g4" style={{ alignItems: "start" }}>
            <div className="card">
              <h3 className="d d4">Plain card</h3>
              <p className="so" style={{ marginTop: "8px" }}>
                Plum-2, 32px corners, no border, no shadow.
              </p>
            </div>
            <div className="card" style={{ background: "#ffc53a", color: "#1a0630" }}>
              <h3 className="d d4">Colour card</h3>
              <p style={{ marginTop: "8px" }}>One per view, for the thing that matters.</p>
            </div>
            <div className="nt nt-l" style={{ background: "#ffffff", color: "#1a0630", padding: "34px" }}>
              <h3 className="d d4">Notched sheet</h3>
              <p style={{ marginTop: "8px" }}>Rules, checks and level details.</p>
            </div>
            <div style={{ background: "#241040", borderRadius: "28px", overflow: "hidden" }}>
              <img
                alt="A robot ball floating between glowing tiles"
                src="/assets/games/gravity-gully.webp"
                style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }}
              />
              <div style={{ padding: "18px 20px" }}>
                <h3 className="d d4">Game card</h3>
                <p className="so sm" style={{ marginTop: "6px" }}>
                  Lifts and zooms on hover
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="b">
          <h2 className="d d3">Progress and feedback</h2>
          <div className="g2" style={{ alignItems: "center" }}>
            <div>
              <div className="row" style={{ justifyContent: "space-between", marginBottom: "10px" }}>
                <span className="px" style={{ fontSize: "32px" }}>
                  Level 3
                </span>
                <b>340 of 500 XP</b>
              </div>
              <div className="nt" style={{ "--n": "4px", height: "44px", background: "#0e0518" }}>
                <div
                  style={{
                    height: "100%",
                    width: "68%",
                    background: "repeating-linear-gradient(90deg, #1fe8b0 0 22px, #12c493 22px 26px)",
                  }}
                />
              </div>
            </div>
            <div className="row">
              <div
                className="nt"
                style={{
                  background: "#1fe8b0",
                  color: "#0e0518",
                  padding: "16px 28px",
                  fontWeight: 750,
                  fontSize: "20px",
                }}
              >
                +80 XP. Nice work!
              </div>
              <div
                className="nt"
                style={{
                  background: "#ff6b7d",
                  color: "#0e0518",
                  padding: "16px 28px",
                  fontWeight: 750,
                  fontSize: "20px",
                }}
              >
                That did not save. Try again.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
