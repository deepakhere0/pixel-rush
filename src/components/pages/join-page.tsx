"use client";

import Link from "next/link";
import { useState } from "react";
import { PracticeNote } from "@/components/sample-note";
import { SidePage } from "@/components/side-page";
import { CLASSES } from "@/data/competition";
import { startDemoStudent } from "@/lib/auth/demo";
import { joinTeam, plainCode, useAppState } from "@/lib/store";

const PROBLEMS = {
  unknown: "We cannot find that code. Check it with your team-mate and try again.",
  full: "That team already has three players.",
};

export function JoinPage() {
  const { team } = useAppState();
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [klass, setKlass] = useState("Class 8");
  const [result, setResult] = useState<"" | "joined" | keyof typeof PROBLEMS>("");
  const problem = result === "unknown" || result === "full" ? PROBLEMS[result] : "";
  const ready = plainCode(code).length === 8 && Boolean(name.trim());

  if (result === "joined") {
    return (
      <SidePage who="TROPHY" mood="star" say="Now that is a team!" background="#8a4b00">
        <h1 className="d d2">You are in {team.name}!</h1>
        <p className="lead" style={{ margin: "14px 0 34px" }}>
          {team.players.map((player) => player.name).join(", ")}. Go and plan something wild.
        </p>
        <Link className="btn nt" href="/dashboard">
          Go to my dashboard
        </Link>
      </SidePage>
    );
  }

  return (
    <SidePage
      who="GLITCH"
      mood={problem ? "wow" : "wink"}
      say={problem ? "Hmm, that did not work." : "Got a secret code? I love those."}
      background="#0b4f94"
    >
      <h1 className="d d2" style={{ fontSize: "clamp(34px, 4cqw, 56px)" }}>
        Join your team
      </h1>
      <p className="lead" style={{ margin: "12px 0 34px" }}>
        Your team-mate has the code on their dashboard.
      </p>
      <form
        style={{ display: "grid", gap: "26px" }}
        onSubmit={async (event) => {
          event.preventDefault();
          if (!ready) return;
          const outcome = joinTeam(code, { name: name.trim(), klass });
          if (outcome === "joined") await startDemoStudent().catch(() => {});
          setResult(outcome);
        }}
      >
        <PracticeNote />
        <div className="f">
          <label htmlFor="code">Team code</label>
          <input
            id="code"
            className={`in px${problem ? " bad" : ""}`}
            style={{ fontSize: "28px", textTransform: "uppercase" }}
            maxLength={10}
            autoComplete="off"
            placeholder="RUSH 7K2P"
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setResult("");
            }}
          />
          {problem && (
            <span className="err" role="alert">
              {problem}
            </span>
          )}
        </div>
        <div className="mb" style={{ padding: 0, border: 0 }}>
          <div className="f">
            <label htmlFor="join-name">Your first name</label>
            <input
              id="join-name"
              className="in"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="f">
            <label htmlFor="join-class">Class</label>
            <select
              id="join-class"
              className="in"
              value={klass}
              onChange={(event) => setKlass(event.target.value)}
            >
              {CLASSES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="row" style={{ marginTop: "10px" }}>
          <button type="submit" className="btn nt" disabled={!ready}>
            Join the team
          </button>
          <Link className="lnk" href="/register">
            Start a new team instead
          </Link>
        </div>
      </form>
    </SidePage>
  );
}
