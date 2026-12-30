"use client";

import Link from "next/link";
import { useState } from "react";
import { Robot } from "@/components/robot";
import { SAMPLE_DATA } from "@/config/site";
import {
  SIGN_UPS,
  STAGES,
  STUDENT_COUNT,
  TEAM_COUNT,
  TEAMS,
  TOP_STATES,
  type TeamRecord,
  type TeamStatus,
} from "@/data/competition";
import { formatDate } from "@/lib/selectors";
import { signOut } from "@/lib/sign-out";
import { handleTeam, MAX_PLAYERS, updateOrganiser, useAppState } from "@/lib/store";
import "@/styles/admin.css";

const STATUS: Record<TeamStatus, { label: string; colour: string; icon: string; action: string }> = {
  confirmed: {
    label: "Confirmed",
    colour: "#1fe8b0",
    icon: "M0 3h1v1h1v1h1V4h1V3h1V2h1V1h1v2H6v1H5v1H4v1H3V6H2V5H1V4H0z",
    action: "Done",
  },
  check: { label: "Needs a check", colour: "#ffc53a", icon: "M3 0h1v4H3zM3 5h1v2H3z", action: "Approve" },
  incomplete: {
    label: "Incomplete",
    colour: "#ff98a4",
    icon: "M0 0h1v1h1v1h1v1h1V2h1V1h1V0h1v1H6v1H5v1H4v1h1v1h1v1h1v1H6V6H5V5H4V4H3v1H2v1H1v1H0V6h1V5h1V4h1V3H2V2H1V1H0z",
    action: "Send reminder",
  },
  reminded: { label: "Reminder sent", colour: "#35d6ff", icon: "M0 1h7v5H0z", action: "Done" },
};

const FILTERS = ["All", "Needs a check", "Incomplete"] as const;

const signUpLabel = (count: number, i: number) => {
  const ago = SIGN_UPS.length - 1 - i;
  return `${count} sign-ups, ${ago ? `${ago} days ago` : "today"}`;
};

export function AdminDashboard() {
  const { team, registered, organiser } = useAppState();
  const { stage, handled, draftDate, date } = organiser;
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [asking, setAsking] = useState(false);
  const [hov, setHover] = useState("Point at a bar for the number");
  const [msg, setMessage] = useState("");
  const [sentL, setSent] = useState("");

  const visitorTeam: TeamRecord = {
    name: team.name,
    from: team.place,
    players: team.players.length,
    status: team.players.length < MAX_PLAYERS ? "incomplete" : "check",
  };
  // The sample dashboard edits Chai Coders in place. A newly registered team joins the top of the list.
  const records = registered
    ? [visitorTeam, ...TEAMS.filter((record) => record.name !== team.name)]
    : TEAMS.map((record, i) => (i === 0 ? { ...visitorTeam, from: record.from } : record));
  const teams = records.map((record): TeamRecord => {
    if (!handled[record.name]) return record;
    return { ...record, status: record.status === "incomplete" ? "reminded" : "confirmed" };
  });
  const teamCount = TEAM_COUNT + (registered ? 1 : 0);
  const studentCount = STUDENT_COUNT + (registered ? team.players.length : team.players.length - 2);

  const mood = sentL ? "happy" : "focus";
  const ask = () => setAsking(!asking);
  const setDraft = (event: React.ChangeEvent<HTMLInputElement>) =>
    updateOrganiser({ draftDate: event.target.value });
  const announce = () => {
    updateOrganiser({ date: draftDate });
    setAsking(false);
  };
  const stages = STAGES.map((t, i) => ({
    t,
    on: stage === i,
    cls: i < stage ? "dn" : i === stage ? "on" : "",
    go: () => updateOrganiser({ stage: i }),
  }));
  const kpi = [
    { t: "Teams", v: teamCount.toLocaleString("en-IN"), d: "All stages" },
    { t: "Students", v: studentCount.toLocaleString("en-IN"), d: "Up to three per team" },
    {
      t: "Need a check",
      v: String(teams.filter((record) => record.status === "check").length),
      d: "Waiting for you",
    },
    { t: "Judges ready", v: "18", d: "Of 24 invited" },
  ];
  const days = SIGN_UPS.map((count, i) => ({
    h: `${(count / 120) * 100}%`,
    al: signUpLabel(count, i),
    hi: () => setHover(signUpLabel(count, i)),
  }));
  const geo = TOP_STATES.map(([t, v]) => ({ t, v, w: `${(v / TOP_STATES[0][1]) * 100}%` }));

  const fl = FILTERS.map((t) => ({
    t,
    on: filter === t,
    cls: `btn s nt ${filter === t ? "wh" : "vi"}`,
    go: () => setFilter(t),
  }));
  const rows = teams
    .filter((record) => filter === "All" || STATUS[record.status].label === filter)
    .map((record) => {
      const status = STATUS[record.status];
      return {
        t: record.name,
        c: record.from,
        p: `${record.players} of ${MAX_PLAYERS}`,
        s: status.label,
        col: status.colour,
        ic: status.icon,
        b: status.action,
        off: status.action === "Done",
        go: () => handleTeam(record.name),
      };
    });
  const none = !rows.length;

  const setMsg = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(event.target.value);
    setSent("");
  };
  const noMsg = msg.trim().length < 4;
  const post = () => {
    updateOrganiser({ news: msg.trim() });
    setMessage("");
    setSent(
      SAMPLE_DATA
        ? "Added to the sample student dashboard. No emails were sent."
        : `Sent to ${teamCount.toLocaleString("en-IN")} teams.`,
    );
  };

  return (
    <div className="pr pg-admin" style={{ background: "#190a2c", color: "#ffffff" }}>
      <div className="ad">
        <nav aria-label="Organiser">
          <Link
            className="d"
            href="/"
            style={{
              fontSize: "21px",
              color: "#ffffff",
              textDecoration: "none",
              minHeight: "48px",
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              marginBottom: "14px",
            }}
          >
            PIXEL&nbsp;RUSH
          </Link>
          <a className="n" href="#top" aria-current="page">
            Overview
          </a>
          <a className="n" href="#teams">
            Teams
          </a>
          <a className="n" href="#sign">
            Sign-ups
          </a>
          <a className="n" href="#msg">
            Messages
          </a>
          <Link className="n" href="/judge">
            Judge view
          </Link>
          <Link className="n" href="/dashboard">
            Student view
          </Link>
          <Link className="n" href="/" onClick={signOut}>
            Log out
          </Link>
          <div className="only-l" style={{ width: "190px", margin: "auto auto 0" }}>
            <Robot who="BYTE" mood={mood} over="happy" />
          </div>
        </nav>
        <main style={{ padding: "30px 36px 50px", minWidth: 0 }} id="top">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div>
              <h1 className="d d3">Competition control</h1>
              <p className="mu">
                {SAMPLE_DATA ? "Sample data, for practice only" : "Live competition data"}
              </p>
            </div>
            <div className="row" style={{ gap: "12px" }}>
              <span className="chip" style={{ background: "#32165c" }}>
                {date
                  ? `Date: ${formatDate(date)}`
                  : draftDate
                    ? `Draft: ${formatDate(draftDate)}`
                    : "Date: to be announced"}
              </span>
              <button type="button" className="btn s nt" style={{ "--n": "4px" }} onClick={ask}>
                Set the date
              </button>
            </div>
          </div>
          {asking && (
            <div className="pan" style={{ marginTop: "18px", background: "#0b4f94" }}>
              <div className="row" style={{ alignItems: "flex-end" }}>
                <div className="f">
                  <label htmlFor="dt">Competition start</label>
                  <input
                    id="dt"
                    type="date"
                    className="in"
                    style={{ colorScheme: "dark" }}
                    value={draftDate}
                    onChange={setDraft}
                  />
                </div>
                <button type="button" className="btn s cy nt" style={{ "--n": "4px" }} onClick={ask}>
                  Save as draft
                </button>
                <button
                  type="button"
                  className="btn s nt"
                  style={{ "--n": "4px" }}
                  onClick={announce}
                  disabled={draftDate === date}
                >
                  {draftDate || !date ? "Announce it" : "Withdraw the date"}
                </button>
                <button type="button" className="lnk" onClick={ask}>
                  Cancel
                </button>
              </div>
              <p style={{ marginTop: "12px" }}>Nothing is shown to students until you announce it.</p>
            </div>
          )}
          <h2 className="lab" style={{ margin: "28px 0 12px" }}>
            Stage
          </h2>
          <div className="stg">
            {stages.map((s) => (
              <button key={s.t} type="button" className={s.cls} onClick={s.go} aria-pressed={s.on}>
                {s.t}
              </button>
            ))}
          </div>
          <div className="kp" style={{ marginTop: "30px" }}>
            {kpi.map((k) => (
              <div key={k.t}>
                <div className="so sm">{k.t}</div>
                <div className="d" style={{ fontSize: "40px", marginTop: "6px" }}>
                  {k.v}
                </div>
                <div className="mu sm" style={{ marginTop: "4px" }}>
                  {k.d}
                </div>
              </div>
            ))}
          </div>
          <div className="ac" id="sign" style={{ marginTop: "28px" }}>
            <section className="pan">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <h2 className="d d4">Sign-ups, last 14 days</h2>
                <span className="so sm" aria-live="polite">
                  {hov}
                </span>
              </div>
              <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
                <div
                  className="mu xs"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "190px",
                    textAlign: "right",
                    lineHeight: 1,
                  }}
                >
                  <span>120</span>
                  <span>60</span>
                  <span>0</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      height: "190px",
                      borderBottom: "2px solid #6b4bb0",
                      background: "linear-gradient(#3a2168 0 1px, transparent 1px) 0 0 / 100% 95px",
                    }}
                  >
                    {days.map((d, index) => (
                      <button
                        key={index}
                        type="button"
                        className="col"
                        aria-label={d.al}
                        onPointerEnter={d.hi}
                        onFocus={d.hi}
                      >
                        <span style={{ height: d.h }}></span>
                      </button>
                    ))}
                  </div>
                  <div
                    className="mu xs"
                    style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}
                  >
                    <span>14 days ago</span>
                    <span>Today</span>
                  </div>
                </div>
              </div>
            </section>
            <section className="pan">
              <h2 className="d d4">Top states by teams</h2>
              <div style={{ display: "grid", gap: "11px", marginTop: "18px" }}>
                {geo.map((g) => (
                  <div
                    key={g.t}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "124px minmax(0, 1fr) 44px",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <span className="sm">{g.t}</span>
                    <span>
                      <span
                        style={{
                          display: "block",
                          height: "18px",
                          width: g.w,
                          background: "#9a6bff",
                          borderRadius: "0 4px 4px 0",
                        }}
                      ></span>
                    </span>
                    <b className="sm" style={{ textAlign: "right" }}>
                      {g.v}
                    </b>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <section className="pan" id="teams" style={{ marginTop: "24px" }}>
            <div className="row" style={{ justifyContent: "space-between", marginBottom: "12px" }}>
              <h2 className="d d4">Teams</h2>
              <div className="row" role="group" aria-label="Filter teams" style={{ gap: "8px" }}>
                {fl.map((f) => (
                  <button
                    key={f.t}
                    type="button"
                    className={f.cls}
                    style={{ "--n": "4px" }}
                    onClick={f.go}
                    aria-pressed={f.on}
                  >
                    {f.t}
                  </button>
                ))}
              </div>
            </div>
            <div className="tbox">
              <table className="t" style={{ minWidth: "760px" }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "26%" }}>
                      Team
                    </th>
                    <th scope="col" style={{ width: "20%" }}>
                      From
                    </th>
                    <th scope="col" style={{ width: "14%" }}>
                      Players
                    </th>
                    <th scope="col" style={{ width: "20%" }}>
                      Status
                    </th>
                    <th scope="col" style={{ width: "20%" }}>
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.t}>
                      <th scope="row">{r.t}</th>
                      <td>{r.c}</td>
                      <td>{r.p}</td>
                      <td>
                        <span className="stt">
                          <svg width="14" height="14" viewBox="0 0 7 7" aria-hidden="true">
                            <path d={r.ic} fill={r.col} />
                          </svg>
                          {r.s}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn s vi nt"
                          style={{ "--n": "4px", minHeight: "44px" }}
                          disabled={r.off}
                          onClick={r.go}
                        >
                          {r.b}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {none && (
              <p className="lead" style={{ padding: "26px 0 8px" }}>
                All clear. No teams are waiting here.
              </p>
            )}
          </section>
          <section className="pan" id="msg" style={{ marginTop: "24px" }}>
            <h2 className="d d4">Send an announcement</h2>
            <div className="row" style={{ alignItems: "flex-end", marginTop: "14px" }}>
              <div className="f" style={{ flex: "1 1 380px" }}>
                <label htmlFor="an">Message to all teams</label>
                <input
                  id="an"
                  className="in"
                  value={msg}
                  onChange={setMsg}
                  placeholder="Short and clear works best"
                />
              </div>
              <button
                type="button"
                className="btn nt"
                style={{ minHeight: "56px" }}
                disabled={noMsg}
                onClick={post}
              >
                Send
              </button>
            </div>
            <p
              role="status"
              style={{ marginTop: "12px", minHeight: "26px", color: "#1fe8b0", fontWeight: 600 }}
            >
              {sentL}
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
