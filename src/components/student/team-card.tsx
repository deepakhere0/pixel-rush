"use client";

import { useState } from "react";
import { CLASSES } from "@/data/competition";
import { ROBOTS, type RobotName } from "@/data/robots";
import { useCopyCode } from "@/lib/copy-code";
import { addPlayer, MAX_PLAYERS, updateTeam, useAppState, type Player } from "@/lib/store";

const COMPANIONS: RobotName[] = ["PIXI", "GLITCH", "TROPHY"];
const GROUNDS = ["#8a0a6b", "#0b4f94", "#8a4b00"];

interface TeamCardProps {
  adding: boolean;
  setAdding: (adding: boolean) => void;
}

/** The team panel: who is in, the join code, and a manage mode for renaming, editing and removing players. */
export function TeamCard({ adding, setAdding }: TeamCardProps) {
  const { team } = useAppState();
  const [managing, setManaging] = useState(false);
  const [name, setName] = useState("");
  const [klass, setKlass] = useState("Class 9");
  const { copied, copy } = useCopyCode(team.code);
  const spots = MAX_PLAYERS - team.players.length;

  const editPlayer = (index: number, change: Partial<Player>) =>
    updateTeam({
      players: team.players.map((player, i) => (i === index ? { ...player, ...change } : player)),
    });
  const removePlayer = (index: number) => updateTeam({ players: team.players.filter((_, i) => i !== index) });

  const add = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    addPlayer({ name: name.trim(), klass });
    setName("");
    setAdding(false);
  };

  return (
    <section id="team" className="card" style={{ background: "#07664f" }}>
      <div
        className="row"
        style={{ justifyContent: "space-between", flexWrap: "nowrap", alignItems: "flex-start" }}
      >
        <h2 className="d d3" style={{ overflowWrap: "anywhere", minWidth: 0 }}>
          {team.name}
        </h2>
        <button
          type="button"
          className="lnk"
          style={{ fontSize: "16px", minHeight: "44px", margin: "-9px 0", flex: "none" }}
          onClick={() => setManaging(!managing)}
          aria-expanded={managing}
        >
          {managing ? "Finish" : "Manage"}
        </button>
      </div>
      {managing && (
        <div className="f" style={{ marginTop: "18px" }}>
          <label htmlFor="team-name">Team name</label>
          <input
            id="team-name"
            className="in"
            maxLength={24}
            defaultValue={team.name}
            onBlur={(event) => {
              const next = event.target.value.trim();
              if (next.length > 2) updateTeam({ name: next });
              else event.target.value = team.name;
            }}
          />
        </div>
      )}
      <div style={{ margin: "14px 0 18px" }}>
        {team.players.map((player, i) => (
          <div key={i} className="tm">
            <span className="f2" style={{ background: GROUNDS[i] }}>
              <img alt="" src={ROBOTS[COMPANIONS[i]].cutout} />
            </span>
            {managing ? (
              <>
                <input
                  // Uncontrolled, so it starts over when a removal shifts the rows.
                  key={team.players.length}
                  className="in"
                  style={{ flex: "1 1 90px", minWidth: 0 }}
                  aria-label={`Player ${i + 1} name`}
                  defaultValue={player.name}
                  onBlur={(event) => {
                    const next = event.target.value.trim();
                    if (next) editPlayer(i, { name: next });
                    else event.target.value = player.name;
                  }}
                />
                <select
                  className="in"
                  style={{ flex: "0 1 122px", minWidth: 0, padding: "12px 10px" }}
                  aria-label={`${player.name}'s class`}
                  value={player.klass}
                  onChange={(event) => editPlayer(i, { klass: event.target.value })}
                >
                  {CLASSES.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                {i > 0 && (
                  <button
                    type="button"
                    className="btn s vi nt"
                    style={{ "--n": "4px", padding: "2px 14px 8px" }}
                    aria-label={`Remove ${player.name}`}
                    onClick={() => removePlayer(i)}
                  >
                    <svg width="16" height="16" viewBox="0 0 7 7" aria-hidden="true">
                      <path
                        d="M0 0h1v1h1v1h1v1h1V2h1V1h1V0h1v1H6v1H5v1H4v1h1v1h1v1h1v1H6V6H5V5H4V4H3v1H2v1H1v1H0V6h1V5h1V4h1V3H2V2H1V1H0z"
                        fill="#ffffff"
                      />
                    </svg>
                  </button>
                )}
              </>
            ) : (
              <div style={{ minWidth: 0 }}>
                <b style={{ fontSize: "19px", overflowWrap: "anywhere" }}>{player.name}</b>
                <div className="sm">{[player.klass, player.role].filter(Boolean).join(", ")}</div>
              </div>
            )}
          </div>
        ))}
        {spots > 0 &&
          (adding ? (
            <form className="tm" onSubmit={add} style={{ flexWrap: "wrap" }}>
              <input
                className="in"
                style={{ flex: "1 1 130px", minWidth: 0 }}
                aria-label="New player's first name"
                placeholder="First name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoFocus
              />
              <select
                className="in"
                style={{ flex: "0 1 122px", minWidth: 0, padding: "12px 10px" }}
                aria-label="New player's class"
                value={klass}
                onChange={(event) => setKlass(event.target.value)}
              >
                {CLASSES.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <button type="submit" className="btn s nt" style={{ "--n": "4px" }} disabled={!name.trim()}>
                Add player
              </button>
              <button type="button" className="lnk" onClick={() => setAdding(false)}>
                Cancel
              </button>
            </form>
          ) : (
            <button type="button" className="tm slot" onClick={() => setAdding(true)}>
              <span className="f2" style={{ border: "3px dashed #7fe3c8" }}>
                <svg width="22" height="22" viewBox="0 0 5 5" aria-hidden="true">
                  <path d="M2 0h1v2h2v1H3v2H2V3H0V2h2z" fill="#ffffff" />
                </svg>
              </span>
              <span>
                <b style={{ fontSize: "19px" }}>{spots === 1 ? "One spot left" : "Two spots left"}</b>
                <span className="sm" style={{ display: "block" }}>
                  Teams need three students
                </span>
              </span>
            </button>
          ))}
      </div>
      <div className="row">
        <span
          className="px nt"
          style={{ "--n": "4px", fontSize: "28px", background: "#0e0518", padding: "6px 18px" }}
        >
          {team.code}
        </span>
        <button type="button" className="btn s wh nt" style={{ "--n": "4px" }} onClick={copy}>
          {copied ? "Copied" : "Copy code"}
        </button>
      </div>
    </section>
  );
}
