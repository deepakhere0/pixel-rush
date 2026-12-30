"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GridGlow } from "@/components/grid-glow";
import { Robot } from "@/components/robot";
import { PublishForm } from "@/components/student/publish-form";
import { TeamCard } from "@/components/student/team-card";
import { MINI_GAMES } from "@/lib/mini-game-engine";
import { formatDate } from "@/lib/selectors";
import { signOut } from "@/lib/sign-out";
import { gainXp, MAX_PLAYERS, setQuest, updateSubmission, useAppState, XP_PER_LEVEL } from "@/lib/store";
import { isSecureLink } from "@/lib/validate";
import type { PlayableKey } from "@/data/games";
import "@/styles/student.css";

const PLUS = "M4 2h1v2h2v1H5v2H4V5H2V4h2z";
const TICK = "M2 4h1v1h1V4h1V3h1V2h1v1H6v1H5v1H4v1H3V5H2z";

const LINK_FIELDS = [
  ["Game link", "https://your-game-link"],
  ["GitHub link", "https://github.com/your-team"],
  ["Demo video", "https://your-video-link"],
];

export function StudentDashboard({ userName }: { userName?: string }) {
  const router = useRouter();
  const { team, registered, progress, best, submission, organiser } = useAppState();
  const [toast, setToast] = useState("");
  const [tip, setTip] = useState("Tap a badge to see how to earn it.");
  const [fresh, setFresh] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const { xp, level, quests: steps } = progress;
  const goal = XP_PER_LEVEL;
  const pct = `${(xp / goal) * 100}%`;
  const mood = toast ? "star" : "happy";
  const firstName = (userName ?? team.players[0]?.name ?? "player").split(" ")[0];
  const full = team.players.length === MAX_PLAYERS;

  const reward = (amount: number, message: string) => {
    const reached = gainXp(amount);
    if (reached === 4) setFresh("Level Four");
    setToast(reached ? `Level up! You are level ${reached}` : message);
  };

  const [topGame, topScore] =
    (Object.entries(best) as [PlayableKey, number][]).sort((one, two) => two[1] - one[1])[0] ?? [];
  const played = topGame
    ? `You scored ${topScore} in ${MINI_GAMES[topGame].title}`
    : registered
      ? "Any game in the gallery counts"
      : "You scored 40 in Mango Rain";

  const doneN = steps.filter((step) => step === 2).length;
  const quests = [
    { t: "Register your team", d: "Done on day one", xp: 100 },
    { t: "Play a sample game", d: played, xp: 80, start: () => router.push("/games") },
    { t: "Make a square move", d: "Ask any AI tool to build it", xp: 120, start: () => setQuest(2, 1) },
    {
      t: "Invite a third player",
      d: full ? "Your team is complete" : "Share your team code",
      xp: 100,
      start: () => {
        setAdding(true);
        document.getElementById("team")?.scrollIntoView({ block: "center" });
      },
    },
  ].map((quest, i) => {
    const step = steps[i];
    return {
      t: quest.t,
      d: quest.d,
      c: ["#8f72d6", "#ffc53a", "#1fe8b0"][step],
      i: step === 2 ? TICK : PLUS,
      b: ["Start", `Claim ${quest.xp} XP`, "Done"][step],
      off: step === 2,
      cls: `btn s nt ${step === 1 ? "gd" : "vi"}`,
      go: () => {
        if (step === 0) return quest.start?.();
        setQuest(i, 2);
        reward(quest.xp, `+${quest.xp} XP. Nice work!`);
      },
    };
  });

  const badges = (
    [
      ["First Step", "ticket", true, "Earned for registering."],
      [
        "Player One",
        "controller",
        !registered || steps[1] > 0,
        !registered || steps[1] > 0 ? "Earned for playing a sample game." : "Play any sample game.",
      ],
      ["Bug Spotter", "mystery-box", false, "Find and fix one bug."],
      [
        "Level Four",
        "bolt",
        level > 3,
        level > 3 ? "Earned for reaching level 4." : `Reach level 4.${level === 3 ? " You are close." : ""}`,
      ],
      ["Full Team", "heart", full, "Fill all three spots in your team."],
      ["Lift-off", "rocket", submission.sent, "Complete your submission."],
      ["Judged", "medal", false, "Get your first score from a judge."],
      ["Champion", "trophy-cup", false, "Win Pixel Rush. No pressure."],
    ] as const
  ).map(([t, image, earned, how]) => ({
    t,
    img: `/assets/props/${image}.webp`,
    cls: earned ? (fresh === t ? "new" : "") : "lk",
    al: `${t}, ${earned ? "earned" : "locked"}`,
    go: () => setTip(`${t}: ${how}`),
  }));

  const { links, sent } = submission;
  const ready = links.filter(isSecureLink).length;
  const subs = LINK_FIELDS.map(([l, p], i) => {
    const v = links[i];
    const ok = isSecureLink(v);
    const bad = v.length > 7 && !ok;
    return {
      id: `link-${i}`,
      l,
      p,
      v,
      bad,
      cls: `in${ok ? " ok" : bad ? " bad" : ""}`,
      s: ok ? "Ready" : v ? "Check link" : "Missing",
      c: ok ? "#1fe8b0" : v ? "#ff98a4" : "#b3a1d8",
      set: (event: React.ChangeEvent<HTMLInputElement>) => {
        const next = links.slice() as typeof links;
        next[i] = event.target.value.trim();
        updateSubmission({ links: next, sent: false });
      },
    };
  });
  const notReady = ready < 3 || sent;
  const sst = sent ? "Submitted" : `${ready} of 3 ready`;
  const sbg = ready === 3 ? "#1fe8b0" : "#ffc53a";
  const subL = sent ? "Submitted. Well done!" : "Submit practice entry";
  const submit = () => {
    updateSubmission({ sent: true, rewarded: true });
    setFresh("Lift-off");
    // Sending changed links again is fine, but the XP counts once.
    if (submission.rewarded) setToast("Practice entry updated.");
    else reward(60, "Practice entry sent. +60 XP");
  };

  const news =
    organiser.news ||
    (organiser.date
      ? `The Game Jam starts on ${formatDate(organiser.date)}.`
      : "Registration is open. The competition date will be announced here first.");

  return (
    <div className="pr pg-student" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header style={{ position: "relative", background: "#3a129e" }}>
        <GridGlow />
        <div className="wrap" style={{ position: "relative", paddingTop: "22px" }}>
          <div className="row" style={{ justifyContent: "space-between" }}>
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
            <nav className="row" aria-label="Dashboard" style={{ gap: "24px" }}>
              <a className="lnk" href="#quests">
                Quests
              </a>
              <a className="lnk" href="#submit">
                Submission
              </a>
              <a className="lnk" href="#team">
                Team
              </a>
              <Link className="btn s vi nt" style={{ "--n": "4px" }} href="/" onClick={signOut}>
                Log out
              </Link>
            </nav>
          </div>
          <div className="sd-top" style={{ marginTop: "20px" }}>
            <div className="cmp" style={{ marginBottom: "-26px" }}>
              <Robot who={team.mascot} mood={mood} over="love" />
            </div>
            <div style={{ paddingBottom: "40px" }}>
              <h1 className="d d2" style={{ fontSize: "clamp(34px, 4.2cqw, 60px)" }}>
                Hi {firstName}!
              </h1>
              <p style={{ fontSize: "21px", margin: "10px 0 24px" }}>
                {team.name}, {team.place}. Your companion is {team.mascot}.
              </p>
              <div className="row" style={{ justifyContent: "space-between", marginBottom: "10px" }}>
                <span className="px" style={{ fontSize: "30px" }}>
                  Level {level}
                </span>
                <span style={{ fontWeight: 650 }}>
                  {xp} of {goal} XP
                </span>
              </div>
              <div
                className="xp nt"
                role="progressbar"
                aria-valuenow={xp}
                aria-valuemin={0}
                aria-valuemax={goal}
                aria-label="Experience points"
              >
                <b style={{ width: pct }} />
              </div>
            </div>
            <div className="nt" style={{ background: "#0e0518", padding: "24px 28px", marginBottom: "40px" }}>
              <div style={{ fontWeight: 650 }}>Game Jam starts</div>
              <div
                className="px"
                style={{ fontSize: organiser.date ? "30px" : "44px", lineHeight: 1.1, color: "#35d6ff" }}
              >
                {organiser.date ? formatDate(organiser.date) : "TBA"}
              </div>
              <div className="mu sm">
                {organiser.date ? "Get your team ready" : "We will announce the date"}
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="wrap sd-g" style={{ paddingTop: "48px", paddingBottom: "90px" }}>
        <div style={{ display: "grid", gap: "28px" }}>
          <section id="quests" className="card">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <h2 className="d d3">Warm-up quests</h2>
              <span className="so">{doneN} of 4 done</span>
            </div>
            <div style={{ marginTop: "12px" }}>
              {quests.map((q) => (
                <div key={q.t} className="qs">
                  <svg width="36" height="36" viewBox="0 0 9 9" aria-hidden="true">
                    <path d="M1 0h7v1h1v7H8v1H1V8H0V1h1z" fill={q.c} />
                    <path d={q.i} fill="#0e0518" />
                  </svg>
                  <div>
                    <b style={{ fontSize: "20px", lineHeight: 1.25, display: "block" }}>{q.t}</b>
                    <span className="mu sm">{q.d}</span>
                  </div>
                  <button
                    type="button"
                    className={q.cls}
                    style={{ "--n": "4px" }}
                    onClick={q.go}
                    disabled={q.off}
                  >
                    {q.b}
                  </button>
                </div>
              ))}
            </div>
          </section>
          <section id="submit" className="card" style={{ background: "#0e0518" }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <h2 className="d d3">Your submission</h2>
              <span className="chip" style={{ background: sbg, color: "#0e0518" }}>
                <i />
                {sst}
              </span>
            </div>
            <p className="so" style={{ margin: "12px 0 14px" }}>
              Practice with this now. The real form opens when the 48 hours begin.
            </p>
            {subs.map((s) => (
              <div key={s.id} className="sb">
                <label htmlFor={s.id} style={{ fontWeight: 650 }}>
                  {s.l}
                </label>
                <div>
                  <input id={s.id} className={s.cls} value={s.v} onChange={s.set} placeholder={s.p} />
                  {s.bad && (
                    <span className="err" style={{ display: "block", marginTop: "6px" }} role="alert">
                      Links start with https://
                    </span>
                  )}
                </div>
                <span style={{ fontWeight: 650, color: s.c }}>{s.s}</span>
              </div>
            ))}
            <button
              type="button"
              className="btn nt"
              style={{ marginTop: "16px" }}
              disabled={notReady}
              onClick={submit}
            >
              {subL}
            </button>
            {sent && <PublishForm />}
          </section>
        </div>
        <div style={{ display: "grid", gap: "28px" }}>
          <section className="card">
            <h2 className="d d3" style={{ marginBottom: "18px" }}>
              Badges
            </h2>
            <div className="bd">
              {badges.map((b) => (
                <button key={b.t} type="button" className={b.cls} onClick={b.go} aria-label={b.al}>
                  <img alt="" src={b.img} />
                  {b.t}
                </button>
              ))}
            </div>
            <p className="so sm" aria-live="polite" style={{ marginTop: "16px", minHeight: "24px" }}>
              {tip}
            </p>
          </section>
          <TeamCard adding={adding} setAdding={setAdding} />
          <section className="card" style={{ background: "#ffc53a", color: "#1a0630" }}>
            <h2 className="d d4">News</h2>
            <p style={{ marginTop: "10px", fontSize: "18px", fontWeight: 550 }}>{news}</p>
          </section>
        </div>
      </main>
      {toast && (
        <div
          className="toast nt"
          role="status"
          style={{
            background: "#1fe8b0",
            color: "#0e0518",
            padding: "16px 28px",
            fontWeight: 750,
            fontSize: "20px",
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
