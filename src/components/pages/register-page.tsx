"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { Robot } from "@/components/robot";
import { PracticeNote } from "@/components/sample-note";
import { SAMPLE_DATA } from "@/config/site";
import { CLASSES as classes, INDIAN_STATES as states } from "@/data/competition";
import { ROBOT_NAMES, ROBOTS, type Mood, type RobotName } from "@/data/robots";
import { startDemoStudent } from "@/lib/auth/demo";
import { useCopyCode } from "@/lib/copy-code";
import { registerTeam, useAppState } from "@/lib/store";
import { isEmail } from "@/lib/validate";
import "@/styles/register.css";

const STEPS = ["Team", "Players", "Grown-up", "Check"];
const LAST = STEPS.length - 1;

const fieldClass = (ok: boolean, tried: boolean) => `in${ok ? " ok" : tried ? " bad" : ""}`;

export function RegisterPage() {
  const saved = useAppState().team;
  const [step, setStep] = useState(0);
  const [team, setTeamName] = useState("");
  const [who0, setMascot] = useState<RobotName>("PIXI");
  const [place, setPlaceName] = useState("");
  const [players, setPlayers] = useState(() =>
    Array.from({ length: 3 }, () => ({ name: "", klass: "Class 8" })),
  );
  const [email, setEmailText] = useState("");
  const [ok1, setAgreed] = useState(false);
  const [ok2, setReadRules] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const { copied, copy } = useCopyCode(saved.code);

  const teamOk = team.trim().length > 2;
  const playersOk = players.every((player) => player.name.trim());
  const emailOk = isEmail(email);
  const valid = [teamOk, playersOk, emailOk && ok1 && ok2, true][step] ?? true;
  const bad = tried && !valid;

  const guides: { who: RobotName; mood: Mood; say: string; bg: string }[] = [
    {
      who: who0,
      mood: teamOk ? "happy" : "open",
      say: teamOk ? `Go, ${team.trim()}!` : `Hi, I am ${who0}. What should I call your team?`,
      bg: "#5a1fb8",
    },
    {
      who: "GLITCH",
      mood: "wink",
      say: playersOk ? "A full squad. I like it." : "Three players. I counted twice.",
      bg: "#0b4f94",
    },
    {
      who: "BYTE",
      mood: emailOk ? "happy" : "open",
      say: "Grown-ups first, games second. Well, almost.",
      bg: "#07664f",
    },
    { who: "SPARK", mood: "star", say: "So close! One more tap.", bg: "#8a0a6b" },
    { who: "TROPHY", mood: "star", say: "Welcome to Pixel Rush!", bg: "#8a4b00" },
  ];
  const { who, bg } = guides[step];
  const mood = bad ? "wow" : guides[step].mood;
  const say = bad ? "Oops, something is missing. Have a look." : guides[step].say;

  const [s0, s1, s2, s3, s4] = [0, 1, 2, 3, 4].map((n) => n === step);
  const going = step <= LAST;
  const progress = `Step ${step + 1} of ${STEPS.length}`;
  const bars = STEPS.map((t, i) => ({ t, cls: i < step ? "ok" : i === step ? "on" : "" }));

  const tnBad = tried && !teamOk;
  const tnGood = teamOk;
  const tnc = fieldClass(teamOk, tried);
  const setTeam = (event: React.ChangeEvent<HTMLInputElement>) => setTeamName(event.target.value);
  const avs = ROBOT_NAMES.map((n) => ({
    n,
    img: ROBOTS[n].cutout,
    on: who0 === n,
    cls: `av${who0 === n ? " on" : ""}`,
    go: () => setMascot(n),
  }));
  const placeOut = place || "Not chosen yet";
  const setPlace = (event: React.ChangeEvent<HTMLSelectElement>) => setPlaceName(event.target.value);

  const editPlayer = (index: number, change: Partial<(typeof players)[number]>) =>
    setPlayers(players.map((player, i) => (i === index ? { ...player, ...change } : player)));
  const mem = players.map((player, i) => ({
    id: `p${i}`,
    cid: `k${i}`,
    l: i ? `Player ${i + 1}` : "Player 1 (that is you)",
    v: player.name,
    k: player.klass,
    bad: tried && !player.name.trim(),
    cls: fieldClass(Boolean(player.name.trim()), tried),
    set: (event: React.ChangeEvent<HTMLInputElement>) => editPlayer(i, { name: event.target.value }),
    setk: (event: React.ChangeEvent<HTMLSelectElement>) => editPlayer(i, { klass: event.target.value }),
  }));
  const names = players.map((player) => `${player.name.trim()} (${player.klass})`).join(", ");

  const setEmail = (event: React.ChangeEvent<HTMLInputElement>) => setEmailText(event.target.value);
  const emBad = tried && !emailOk;
  const emc = fieldClass(emailOk, tried);
  const t1 = () => setAgreed(!ok1);
  const t2 = () => setReadRules(!ok2);
  const okBad = tried && !(ok1 && ok2);

  // A short pause stands in for the network request.
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(async () => {
      registerTeam({
        name: team.trim(),
        place: place || "India",
        mascot: who0,
        // The demo keeps no personal details.
        email: SAMPLE_DATA ? "" : email.trim(),
        players: players.map((player) => ({ ...player, name: player.name.trim() })),
      });
      // If this fails, the dashboard link asks for a role instead.
      await startDemoStudent().catch(() => {});
      setBusy(false);
      setStep(LAST + 1);
    }, 1100);
    return () => clearTimeout(timer);
  }, [busy, email, place, players, team, who0]);

  // Next keeps this page mounted after you leave it. Start afresh next time, once a team is registered.
  useLayoutEffect(
    () => () => {
      if (step <= LAST) return;
      setStep(0);
      setTeamName("");
      setPlayers((list) => list.map((player) => ({ ...player, name: "" })));
      setEmailText("");
      setAgreed(false);
      setReadRules(false);
    },
    [step],
  );

  const back = () => {
    setStep(Math.max(0, step - 1));
    setTried(false);
  };
  const next = () => {
    if (!valid) return setTried(true);
    if (step === LAST) return setBusy(true);
    setStep(step + 1);
    setTried(false);
  };
  const nextL = busy ? "Saving your spot" : step === LAST ? "Register our team" : "Continue";
  const copyL = copied ? "Code copied" : "Copy team code";

  return (
    <div className="pr pg-register" style={{ background: "#190a2c", color: "#ffffff" }}>
      <div className="rg">
        <div className="lf" style={{ background: bg }}>
          <div
            style={{
              padding: "28px 40px 0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <Link
              className="d"
              href="/"
              style={{
                fontSize: "24px",
                color: "#ffffff",
                textDecoration: "none",
                minHeight: "44px",
                display: "flex",
                alignItems: "center",
              }}
            >
              PIXEL&nbsp;RUSH
            </Link>
            <Link className="lnk" href="/" style={{ fontSize: "16px", whiteSpace: "nowrap" }}>
              Back to site
            </Link>
          </div>
          <div style={{ marginTop: "auto", padding: "34px 40px 0" }}>
            <div className="bub" aria-live="polite">
              {say}
            </div>
          </div>
          <div className="rb3" style={{ width: "620px", maxWidth: "105%", margin: "10px auto -90px" }}>
            <Robot who={who} mood={mood} over="love" />
          </div>
        </div>
        <div className="rt">
          {going && (
            <div className="pg" aria-label={progress} role="img">
              {bars.map((b) => (
                <div key={b.t} className={b.cls}>
                  <i className="nt" style={{ "--n": "2px" }}>
                    <b />
                  </i>
                  {b.t}
                </div>
              ))}
            </div>
          )}
          {going && SAMPLE_DATA && (
            <div style={{ marginTop: "28px" }}>
              <PracticeNote />
            </div>
          )}
          {s0 && (
            <div style={{ marginTop: "50px" }}>
              <h1 className="d d2" style={{ fontSize: "clamp(34px, 4cqw, 56px)" }}>
                Name your team
              </h1>
              <p className="lead" style={{ margin: "12px 0 34px" }}>
                Something you will be proud to see on a leaderboard.
              </p>
              <div className="f">
                <label htmlFor="tn">Team name</label>
                <input
                  id="tn"
                  className={tnc}
                  value={team}
                  onChange={setTeam}
                  maxLength={24}
                  placeholder="For example, Chai Coders"
                  aria-invalid={tnBad}
                />
                {tnBad && (
                  <span className="err" role="alert">
                    Your team needs a name with at least 3 letters.
                  </span>
                )}
                {tnGood && (
                  <span className="hint" style={{ color: "#1fe8b0" }}>
                    Great name.
                  </span>
                )}
              </div>
              <fieldset style={{ border: 0, padding: 0, margin: "32px 0 0" }}>
                <legend className="lab" style={{ marginBottom: "14px" }}>
                  Pick your team mascot
                </legend>
                <div className="row" style={{ gap: "12px" }}>
                  {avs.map((a) => (
                    <button
                      key={a.n}
                      type="button"
                      className={a.cls}
                      onClick={a.go}
                      aria-pressed={a.on}
                      aria-label={a.n}
                    >
                      <img alt="" src={a.img} />
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="f" style={{ marginTop: "32px" }}>
                <label htmlFor="st">State or union territory</label>
                <select id="st" className="in" value={place} onChange={setPlace}>
                  <option value="">Choose one</option>
                  {states.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
          {s1 && (
            <div style={{ marginTop: "50px" }}>
              <h1 className="d d2" style={{ fontSize: "clamp(34px, 4cqw, 56px)" }}>
                Add your three players
              </h1>
              <p className="lead" style={{ margin: "12px 0 14px" }}>
                First names are enough for now.
              </p>
              {mem.map((p) => (
                <div key={p.id} className="mb">
                  <div className="f">
                    <label htmlFor={p.id}>{p.l}</label>
                    <input
                      id={p.id}
                      className={p.cls}
                      value={p.v}
                      onChange={p.set}
                      placeholder="First name"
                    />
                    {p.bad && (
                      <span className="err" role="alert">
                        Add this player&apos;s name.
                      </span>
                    )}
                  </div>
                  <div className="f">
                    <label htmlFor={p.cid}>Class</label>
                    <select id={p.cid} className="in" value={p.k} onChange={p.setk}>
                      {classes.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
          {s2 && (
            <div style={{ marginTop: "50px" }}>
              <h1 className="d d2" style={{ fontSize: "clamp(34px, 4cqw, 56px)" }}>
                Bring in a grown-up
              </h1>
              <p className="lead" style={{ margin: "12px 0 30px" }}>
                A parent, guardian or teacher should know you are taking part. We will send updates to them.
              </p>
              <div className="f">
                <label htmlFor="em">Their email</label>
                <input
                  id="em"
                  type="email"
                  className={emc}
                  value={email}
                  onChange={setEmail}
                  placeholder="name@example.com"
                  aria-invalid={emBad}
                />
                {emBad && (
                  <span className="err" role="alert">
                    That email does not look complete. Check for an @ and a dot.
                  </span>
                )}
              </div>
              <div style={{ marginTop: "26px" }}>
                <label className="cb">
                  <input type="checkbox" checked={ok1} onChange={t1} />
                  <span>A parent, guardian or teacher knows about this and agrees.</span>
                </label>
                <label className="cb">
                  <input type="checkbox" checked={ok2} onChange={t2} />
                  <span>
                    Our team has read the{" "}
                    <Link href="/rules" style={{ color: "#35d6ff" }}>
                      competition rules
                    </Link>
                    .
                  </span>
                </label>
                {okBad && (
                  <span className="err" role="alert">
                    Please tick both boxes to continue.
                  </span>
                )}
              </div>
            </div>
          )}
          {s3 && (
            <div style={{ marginTop: "50px" }}>
              <h1 className="d d2" style={{ fontSize: "clamp(34px, 4cqw, 56px)" }}>
                Does this look right?
              </h1>
              <p className="lead" style={{ margin: "12px 0 30px" }}>
                You can change things later from your dashboard.
              </p>
              <div className="card">
                <dl className="sm-r">
                  <dt>Team</dt>
                  <dd>{team}</dd>
                  <dt>From</dt>
                  <dd>{placeOut}</dd>
                  <dt>Players</dt>
                  <dd>{names}</dd>
                  <dt>Mascot</dt>
                  <dd>{who0}</dd>
                  <dt>Grown-up</dt>
                  <dd style={{ overflowWrap: "anywhere" }}>{email}</dd>
                  <dt>Entry fee</dt>
                  <dd style={{ color: "#1fe8b0" }}>Free</dd>
                </dl>
              </div>
            </div>
          )}
          {s4 && (
            <div style={{ margin: "auto 0" }}>
              <h1 className="d d2">You are in!</h1>
              <p className="lead" style={{ margin: "14px 0 34px" }}>
                {SAMPLE_DATA
                  ? "This is a practice team, saved only in this browser. Real registration has not opened yet."
                  : "Share the team code so your friends can join. We will email you when the date is announced."}
              </p>
              <div
                style={{
                  display: "flex",
                  maxWidth: "560px",
                  background: "#ff35c4",
                  color: "#1a0630",
                  borderRadius: "24px",
                  transform: "rotate(-2deg)",
                  animation: "rg-tk .8s cubic-bezier(.2,.9,.25,1.3) 1",
                }}
              >
                <div style={{ flex: 1, padding: "28px 30px", minWidth: 0 }}>
                  <div style={{ fontWeight: 650 }}>
                    {SAMPLE_DATA ? "Sample team pass" : "Pixel Rush team pass"}
                  </div>
                  <div className="d d3" style={{ margin: "8px 0 18px", overflowWrap: "anywhere" }}>
                    {team}
                  </div>
                  <div style={{ fontWeight: 600 }}>{names}</div>
                </div>
                <div
                  style={{
                    background: "#35d6ff",
                    borderRadius: "0 24px 24px 0",
                    borderLeft: "5px dashed #190a2c",
                    padding: "28px 22px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  <span style={{ fontSize: "15px", fontWeight: 650 }}>Team code</span>
                  <span className="px" style={{ fontSize: "34px", lineHeight: 1.1 }}>
                    {saved.code.slice(0, 4)}
                    <br />
                    {saved.code.slice(5)}
                  </span>
                </div>
              </div>
              <div className="row" style={{ marginTop: "44px" }}>
                <Link className="btn nt" href="/dashboard">
                  Go to my dashboard
                </Link>
                <button type="button" className="btn vi nt" onClick={copy}>
                  {copyL}
                </button>
              </div>
            </div>
          )}
          {going && (
            <div
              className="row"
              style={{ marginTop: "auto", paddingTop: "44px", justifyContent: "space-between" }}
            >
              <button type="button" className="btn vi nt" onClick={back} disabled={s0 || busy}>
                Back
              </button>
              <button type="button" className="btn nt" onClick={next} disabled={busy}>
                {nextL}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
