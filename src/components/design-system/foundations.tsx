import "@/styles/ds-foundations.css";

const sp = [4, 8, 12, 16, 24, 32, 48, 72, 120].map((size, i) => ({ n: `--s${i + 1}`, v: `${size}px` }));

export function FoundationsPage() {
  return (
    <div className="pr pg-ds-foundations" style={{ background: "#190a2c", color: "#ffffff" }}>
      <div className="wrap" style={{ paddingTop: "80px", paddingBottom: "90px" }}>
        <h1 className="d d1">Foundations</h1>
        <p className="lead" style={{ margin: "16px 0 60px", maxWidth: "760px" }}>
          Every value here is a variable in pr.css, the one stylesheet all screens share. Build from the
          names, not the hex codes.
        </p>
        <h2 className="d d3" style={{ marginBottom: "20px" }}>
          Grounds
        </h2>
        <div className="sw">
          <div style={{ background: "#0e0518" }}>
            <b>--ink</b>
            <span className="so">
              #0E0518
              <br />
              Deepest ground, inputs
            </span>
          </div>
          <div style={{ background: "#190a2c" }}>
            <b>--plum</b>
            <span className="so">
              #190A2C
              <br />
              Page
            </span>
          </div>
          <div style={{ background: "#241040" }}>
            <b>--plum-2</b>
            <span className="so">
              #241040
              <br />
              Cards
            </span>
          </div>
          <div style={{ background: "#32165c" }}>
            <b>--grape</b>
            <span className="so">
              #32165C
              <br />
              Hover, quiet buttons
            </span>
          </div>
          <div style={{ background: "#3a129e" }}>
            <b>Royal</b>
            <span style={{ color: "#ffffff" }}>
              #3A129E
              <br />
              Feature sections
            </span>
          </div>
          <div style={{ background: "#4a1fc0" }}>
            <b>--violet-deep</b>
            <span style={{ color: "#ffffff" }}>
              #4A1FC0
              <br />
              Button edges, done
            </span>
          </div>
        </div>
        <h2 className="d d3" style={{ margin: "54px 0 20px" }}>
          Accents
        </h2>
        <div className="sw" style={{ color: "#1a0630" }}>
          <div style={{ background: "#ff35c4" }}>
            <b>--magenta</b>
            <span>
              #FF35C4
              <br />
              Main action. Ink text
            </span>
          </div>
          <div style={{ background: "#8148ff", color: "#ffffff" }}>
            <b>--violet</b>
            <span>
              #8148FF
              <br />
              Frames. White text
            </span>
          </div>
          <div style={{ background: "#35d6ff" }}>
            <b>--cyan</b>
            <span>
              #35D6FF
              <br />
              Focus, selected, info
            </span>
          </div>
          <div style={{ background: "#1fe8b0" }}>
            <b>--mint</b>
            <span>
              #1FE8B0
              <br />
              Success, progress
            </span>
          </div>
          <div style={{ background: "#ffc53a" }}>
            <b>--gold</b>
            <span>
              #FFC53A
              <br />
              Prizes, rewards
            </span>
          </div>
          <div style={{ background: "#ff6b7d" }}>
            <b>--coral</b>
            <span>
              #FF6B7D
              <br />
              Errors only
            </span>
          </div>
        </div>
        <h2 className="d d3" style={{ margin: "54px 0 20px" }}>
          Robot grounds
        </h2>
        <div className="sw" style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
          <div style={{ background: "#8a0a6b" }}>
            <b>PIXI</b>
            <span>#8A0A6B</span>
          </div>
          <div style={{ background: "#0b4f94" }}>
            <b>BYTE</b>
            <span>#0B4F94</span>
          </div>
          <div style={{ background: "#4a1fc0" }}>
            <b>GLITCH</b>
            <span>#4A1FC0</span>
          </div>
          <div style={{ background: "#07664f" }}>
            <b>SPARK</b>
            <span>#07664F</span>
          </div>
          <div style={{ background: "#8a4b00" }}>
            <b>TROPHY</b>
            <span>#8A4B00</span>
          </div>
        </div>
        <p className="so" style={{ marginTop: "16px" }}>
          Text: white on grounds, --soft #D6C9F0 for longer reading, --mute #B3A1D8 for small notes. All pass
          4.5 to 1 on plum.
        </p>
        <h2 className="d d3" style={{ margin: "80px 0 10px" }}>
          Type
        </h2>
        <p className="so" style={{ marginBottom: "14px" }}>
          Anek Latin, designed in India by Ek Type, does nearly everything. Its wide, heavy cut is our voice.
          Jersey 10 is for scores, levels and clocks only. It has no rupee sign, so prices are always set in
          Anek Latin.
        </p>
        <div className="ty">
          <span className="so">
            .d .d1
            <br />
            44 to 112px, 800, wide
          </span>
          <span className="d d1">Rush hour</span>
        </div>
        <div className="ty">
          <span className="so">
            .d .d2
            <br />
            36 to 76px, 800, wide
          </span>
          <span className="d d2">Meet the squad</span>
        </div>
        <div className="ty">
          <span className="so">
            .d .d3
            <br />
            26 to 40px, 800, wide
          </span>
          <span className="d d3">Name your team</span>
        </div>
        <div className="ty">
          <span className="so">
            .d .d4
            <br />
            20 to 24px, 800, wide
          </span>
          <span className="d d4">People&apos;s Choice Award</span>
        </div>
        <div className="ty">
          <span className="so">
            .lead
            <br />
            18 to 23px, 400
          </span>
          <span className="lead">Bring an idea, describe it to an AI tool, test it, and share it.</span>
        </div>
        <div className="ty">
          <span className="so">
            Body
            <br />
            18px, 400 to 650
          </span>
          <span>Teams have three students. Registration is free.</span>
        </div>
        <div className="ty">
          <span className="so">
            .px Jersey 10
            <br />
            22px and up
          </span>
          <span className="px" style={{ fontSize: "54px", lineHeight: 1, color: "#35d6ff" }}>
            Level 3 &nbsp; 47:59:12
          </span>
        </div>
        <div className="g2" style={{ marginTop: "80px", gap: "60px" }}>
          <div>
            <h2 className="d d3" style={{ marginBottom: "20px" }}>
              Spacing
            </h2>
            <div style={{ display: "grid", gap: "12px" }}>
              {sp.map((s) => (
                <div
                  key={s.n}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "70px 70px 1fr",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span>{s.n}</span>
                  <span className="mu">{s.v}</span>
                  <span
                    style={{ display: "block", height: "20px", width: s.v, background: "#35d6ff" }}
                  ></span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="d d3" style={{ marginBottom: "20px" }}>
              Corners
            </h2>
            <div className="rad">
              <div>
                <i style={{ borderRadius: "10px" }} />
                <b>--r1, 10px</b>
                <p className="mu sm">Inputs, small parts</p>
              </div>
              <div>
                <i style={{ borderRadius: "18px" }} />
                <b>--r2, 18px</b>
                <p className="mu sm">Panels in dashboards</p>
              </div>
              <div>
                <i style={{ borderRadius: "32px" }} />
                <b>--r3, 32px</b>
                <p className="mu sm">Cards</p>
              </div>
              <div>
                <i className="nt" style={{ "--n": "10px" }} />
                <b>.nt, pixel notch</b>
                <p className="mu sm">Buttons, screens, moments</p>
              </div>
            </div>
          </div>
        </div>
        <h2 className="d d3" style={{ margin: "80px 0 20px" }}>
          Motion
        </h2>
        <div className="g4">
          <div className="card">
            <div className="nt bob" style={{ width: "80px", height: "80px", background: "#ff35c4" }} />
            <h3 className="d d4" style={{ margin: "26px 0 6px" }}>
              Float
            </h3>
            <p className="so sm">5s, 12px. Robots and props at rest.</p>
          </div>
          <div className="card">
            <div className="nt spin" style={{ width: "80px", height: "80px", background: "#35d6ff" }} />
            <h3 className="d d4" style={{ margin: "26px 0 6px" }}>
              Drift
            </h3>
            <p className="so sm">7s, small tilt. Coins, hearts.</p>
          </div>
          <div className="card">
            <div
              className="nt"
              style={{
                width: "80px",
                height: "80px",
                background: "#1fe8b0",
                animation: "pr-hop 1.6s var(--ease) infinite",
              }}
            />
            <h3 className="d d4" style={{ margin: "26px 0 6px" }}>
              Hop
            </h3>
            <p className="so sm">0.6s. A robot noticing you.</p>
          </div>
          <div className="card">
            <div
              className="nt"
              style={{
                width: "80px",
                height: "80px",
                background: "#ffc53a",
                animation: "pr-pop 1.4s var(--ease) infinite alternate",
              }}
            />
            <h3 className="d d4" style={{ margin: "26px 0 6px" }}>
              Pop
            </h3>
            <p className="so sm">0.35s. Rewards and new badges.</p>
          </div>
        </div>
        <p className="lead" style={{ marginTop: "24px", maxWidth: "900px" }}>
          When someone has Reduce Motion on, everything rests in its final position. Counters show the final
          number at once and robots stop following the pointer.
        </p>
        <h2 className="d d3" style={{ margin: "80px 0 20px" }}>
          Layout
        </h2>
        <div className="g3">
          <div className="card">
            <h3 className="d d4">Desktop, 1440</h3>
            <p className="so" style={{ marginTop: "8px" }}>
              60px side margins, content up to 1440. Full menu.
            </p>
          </div>
          <div className="card">
            <h3 className="d d4">Tablet, up to 1000</h3>
            <p className="so" style={{ marginTop: "8px" }}>
              36px margins. Menu folds. Two columns at most.
            </p>
          </div>
          <div className="card">
            <h3 className="d d4">Mobile, up to 620</h3>
            <p className="so" style={{ marginTop: "8px" }}>
              20px margins, one column. The hero stacks PIXEL over RUSH.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
