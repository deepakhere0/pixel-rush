import { Robot } from "@/components/robot";
import "@/styles/ds-states.css";

export function StatesPage() {
  return (
    <div className="pr pg-ds-states" style={{ background: "#190a2c", color: "#ffffff" }}>
      <div className="wrap" style={{ paddingTop: "80px", paddingBottom: "90px" }}>
        <h1 className="d d1">States</h1>
        <p className="lead" style={{ margin: "16px 0 50px", maxWidth: "760px" }}>
          Waiting, nothing yet, done, and something went wrong. A robot always tells you which, and what to do
          next.
        </p>
        <div className="sx">
          <section style={{ background: "#0b4f94" }}>
            <span className="so" style={{ color: "#ffffff" }}>
              Loading a page
            </span>
            <div className="two">
              <div>
                <h2 className="d d3">Warming up the arcade</h2>
                <div
                  className="nt"
                  style={{ "--n": "4px", background: "#0e0518", height: "36px", margin: "22px 0 14px" }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: "72%",
                      background: "repeating-linear-gradient(90deg, #35d6ff 0 18px, #1badd6 18px 22px)",
                      animation: "ds-ld 4s ease-out infinite",
                    }}
                  />
                </div>
                <p>Show after half a second, never sooner.</p>
              </div>
              <Robot who="BYTE" mood="focus" over="happy" />
            </div>
          </section>
          <section style={{ background: "#241040" }}>
            <span className="so">Loading a list</span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", margin: "auto 0" }}>
              <div>
                <div className="skel" style={{ height: "190px", borderRadius: "24px" }} />
                <div className="skel" style={{ height: "24px", width: "70%", marginTop: "16px" }} />
                <div className="skel" style={{ height: "18px", width: "45%", marginTop: "10px" }} />
              </div>
              <div>
                <div className="skel" style={{ height: "190px", borderRadius: "24px" }} />
                <div className="skel" style={{ height: "24px", width: "60%", marginTop: "16px" }} />
                <div className="skel" style={{ height: "18px", width: "50%", marginTop: "10px" }} />
              </div>
            </div>
            <p className="so">Same shape as the game cards, so nothing jumps.</p>
          </section>
          <section style={{ background: "#4a1fc0" }}>
            <span style={{ color: "#ffffff" }}>Empty</span>
            <div className="two">
              <div>
                <h2 className="d d3">No games here yet</h2>
                <p style={{ margin: "14px 0 24px" }}>Maybe that is your gap to fill.</p>
                <button type="button" className="btn nt">
                  Register free
                </button>
              </div>
              <Robot who="GLITCH" mood="wink" over="glitch" />
            </div>
          </section>
          <section style={{ background: "#07664f" }}>
            <span style={{ color: "#ffffff" }}>Success</span>
            <div className="two">
              <div>
                <h2 className="d d3">Submitted. Well done!</h2>
                <p style={{ margin: "14px 0 24px" }}>
                  Your game link, GitHub and demo video are all in. You can sleep now.
                </p>
                <button type="button" className="btn wh nt">
                  Back to my dashboard
                </button>
              </div>
              <Robot who="TROPHY" mood="star" over="love" />
            </div>
          </section>
          <section style={{ background: "#8a0a6b" }}>
            <span style={{ color: "#ffffff" }}>Something to fix</span>
            <div className="two">
              <div>
                <h2 className="d d3">That link won&apos;t open</h2>
                <p style={{ margin: "14px 0 18px" }}>
                  We tried your game link and got no answer. Check that it is public, then try again.
                </p>
                <div className="f" style={{ marginBottom: "20px" }}>
                  <label htmlFor="lk">Game link</label>
                  <input id="lk" className="in bad" defaultValue="https://my-game" />
                  <span className="err" style={{ color: "#ffd0d6" }}>
                    This address looks cut off.
                  </span>
                </div>
                <button type="button" className="btn wh nt">
                  Check again
                </button>
              </div>
              <Robot who="PIXI" mood="wow" over="happy" />
            </div>
          </section>
          <section style={{ background: "#0e0518" }}>
            <span className="so">Our mistake</span>
            <div className="two">
              <div>
                <h2 className="d d3">We tripped over a cable</h2>
                <p className="so" style={{ margin: "14px 0 24px" }}>
                  This one is on us. Your work is saved. Try again in a minute.
                </p>
                <button type="button" className="btn nt">
                  Try again
                </button>
              </div>
              <Robot who="GLITCH" mood="glitch" over="wink" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
