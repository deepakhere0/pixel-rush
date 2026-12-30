"use client";

import { useSyncExternalStore } from "react";
import type { RobotName } from "@/data/robots";
import type { Genre, PlayableKey } from "@/data/games";

/**
 * Demo data layer. Everything a visitor changes lives in one object, kept in localStorage, so registration,
 * the dashboards, voting and the leaderboard all react to each other without a backend.
 * To go live, replace `read`, `write` and the actions below with API calls.
 */

export interface Player {
  name: string;
  klass: string;
  role?: string;
}

export interface Team {
  name: string;
  /** City for the sample team, state or union territory for teams registered here. */
  place: string;
  mascot: RobotName;
  code: string;
  players: Player[];
  email: string;
}

/** 0 not started, 1 ready to claim, 2 done. */
export type QuestStep = 0 | 1 | 2;

export interface AppState {
  team: Team;
  /** True once a team was registered or joined in this browser. */
  registered: boolean;
  progress: { xp: number; level: number; quests: QuestStep[] };
  best: Partial<Record<PlayableKey, number>>;
  submission: {
    links: [string, string, string];
    sent: boolean;
    rewarded?: boolean;
    published: { title: string; genre: Genre } | null;
  };
  votes: Record<string, boolean>;
  judging: { marks: Record<string, number[]>; saved: Record<string, boolean>; notes: Record<string, string> };
  organiser: {
    stage: number;
    handled: Record<string, boolean>;
    draftDate: string;
    date: string;
    news: string;
  };
  messages: { name: string; role: string; email: string; question: string }[];
}

export const MAX_PLAYERS = 3;
export const XP_PER_LEVEL = 500;

/** The marks the demo judge starts with. They are already part of the demo averages. */
export const SEED_MARKS: Record<string, number[]> = {
  "Mango Rain": [9, 9, 10, 9],
  "Monsoon Dash": [8, 0, 0, 0],
};

const SEED: AppState = {
  team: {
    name: "Chai Coders",
    place: "Kochi",
    mascot: "PIXI",
    code: "RUSH 7K2P",
    players: [
      { name: "Ananya", klass: "Class 9", role: "idea and story" },
      { name: "Farhan", klass: "Class 9", role: "building" },
    ],
    email: "",
  },
  registered: false,
  progress: { xp: 340, level: 3, quests: [2, 1, 0, 0] },
  best: {},
  submission: { links: ["", "", ""], sent: false, published: null },
  votes: {},
  judging: { marks: SEED_MARKS, saved: { "Mango Rain": true }, notes: {} },
  organiser: { stage: 0, handled: {}, draftDate: "", date: "", news: "" },
  messages: [],
};

const KEY = "pixel-rush-demo-v1";
const listeners = new Set<() => void>();
let current: AppState | null = null;

function read(): AppState {
  if (current) return current;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<AppState> | null;
    current = saved && typeof saved === "object" ? { ...SEED, ...saved } : SEED;
  } catch {
    current = SEED;
  }
  return current;
}

function write(next: AppState) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private browsing or a full disk: the demo still works until the tab closes.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    current = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useAppState = () => useSyncExternalStore(subscribe, read, () => SEED);

type Slice = Exclude<keyof AppState, "registered" | "messages">;
const patch = <K extends Slice>(key: K, change: Partial<AppState[K]>) => {
  const state = read();
  write({ ...state, [key]: { ...state[key], ...change } });
};

/** Compare codes the way people type them: no spaces, any case. */
export const plainCode = (code: string) => code.replace(/[^a-z0-9]/gi, "").toUpperCase();

function newCode() {
  const letters = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // No I, L, O, 0 or 1, which are easy to mix up.
  const picks = crypto.getRandomValues(new Uint32Array(4));
  return `RUSH ${Array.from(picks, (n) => letters[n % letters.length]).join("")}`;
}

const freshProgress = (full: boolean) => ({
  progress: { xp: 100, level: 1, quests: [2, 0, 0, full ? 1 : 0] as QuestStep[] },
  submission: SEED.submission,
});

export function registerTeam(details: Omit<Team, "code">) {
  write({
    ...read(),
    registered: true,
    team: { ...details, code: newCode() },
    ...freshProgress(details.players.length === MAX_PLAYERS),
  });
}

/** In the demo, the only team that exists to be joined is the one in this browser. */
export function joinTeam(code: string, player: Player): "joined" | "unknown" | "full" {
  const { team } = read();
  if (plainCode(code) !== plainCode(team.code)) return "unknown";
  return addPlayer(player) ? "joined" : "full";
}

export function addPlayer(player: Player) {
  const { team, progress } = read();
  if (team.players.length >= MAX_PLAYERS) return false;
  const players = [...team.players, player];
  patch("team", { players });
  if (players.length === MAX_PLAYERS && progress.quests[3] !== 2) setQuest(3, 1);
  return true;
}

export const updateTeam = (change: Partial<Team>) => patch("team", change);

export function setQuest(index: number, step: QuestStep) {
  const quests = read().progress.quests.slice();
  quests[index] = step;
  patch("progress", { quests });
}

/** Adds XP and returns the new level when this gain crossed one. */
export function gainXp(amount: number): number | null {
  let { xp, level } = read().progress;
  xp += amount;
  const up = xp >= XP_PER_LEVEL;
  if (up) {
    xp -= XP_PER_LEVEL;
    level += 1;
  }
  patch("progress", { xp, level });
  return up ? level : null;
}

export function recordScore(game: PlayableKey, score: number) {
  const { best, progress } = read();
  if (score > (best[game] ?? -1)) patch("best", { [game]: score });
  if (progress.quests[1] === 0) setQuest(1, 1);
}

export const updateSubmission = (change: Partial<AppState["submission"]>) => patch("submission", change);

export const toggleVote = (title: string) => patch("votes", { [title]: !read().votes[title] });

export const updateOrganiser = (change: Partial<AppState["organiser"]>) => patch("organiser", change);

export const handleTeam = (name: string) =>
  updateOrganiser({ handled: { ...read().organiser.handled, [name]: true } });

/** Changing a mark reopens the game: it needs saving again. */
export function setMark(title: string, criterion: number, mark: number) {
  const { marks, saved } = read().judging;
  const next = (marks[title] ?? [0, 0, 0, 0]).slice();
  next[criterion] = mark;
  patch("judging", { marks: { ...marks, [title]: next }, saved: { ...saved, [title]: false } });
}

export const saveMarks = (title: string) =>
  patch("judging", { saved: { ...read().judging.saved, [title]: true } });

export const setNote = (title: string, note: string) =>
  patch("judging", { notes: { ...read().judging.notes, [title]: note } });

export const sendMessage = (message: AppState["messages"][number]) => {
  const state = read();
  write({ ...state, messages: [...state.messages, message] });
};
