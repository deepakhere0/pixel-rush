"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Footer } from "@/components/footer";
import { MiniGame } from "@/components/mini-game";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import { GAMES, GENRES, playableFor, type Genre, type PlayableKey } from "@/data/games";
import { prefersReducedMotion } from "@/lib/motion";
import { allGames } from "@/lib/selectors";
import { toggleVote, useAppState } from "@/lib/store";
import "@/styles/gallery.css";

const PLAYABLE = GAMES.filter((game) => game.playable);

export function GalleryPage() {
  const state = useAppState();
  const [game, setGame] = useState<PlayableKey>("dash");
  const [genre, setGenre] = useState<"All" | Genre>("All");
  const topRef = useRef<HTMLDivElement>(null);

  const list = allGames(state).filter((entry) => genre === "All" || entry.genre === genre);
  const by = `by ${PLAYABLE.filter((entry) => entry.playable === game).map((entry) => `${entry.team}, ${entry.city}`)}`;
  const empty = !list.length;
  const showAll = () => setGenre("All");

  const tabs = PLAYABLE.map((entry) => ({
    t: entry.title,
    on: game === entry.playable,
    cls: `fl${game === entry.playable ? " on" : ""}`,
    st: { borderColor: "#fff" },
    go: () => setGame(entry.playable!),
  }));
  const filters = (["All", ...GENRES] as const).map((t) => ({
    t,
    on: genre === t,
    cls: `fl${genre === t ? " on" : ""}`,
    go: () => setGenre(t),
  }));
  const games = list.map((entry, i) => {
    const voted = Boolean(state.votes[entry.title]);
    return {
      t: entry.title,
      team: `${entry.team}, ${entry.city}`,
      genre: entry.genre,
      img: entry.cover,
      alt: entry.alt,
      link: entry.link,
      cls: `gc${list.length === 2 ? " w" : ""}`,
      pl: entry.playable ? "Play" : "Preview",
      n: entry.hearts + (voted ? 1 : 0),
      voted,
      hv: `hv${voted ? " on" : ""}`,
      vl: `${voted ? "Remove heart from" : "Give a heart to"} ${entry.title}`,
      vote: () => toggleVote(entry.title),
      play: () => {
        setGame(playableFor(entry, i));
        topRef.current?.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      },
    };
  });

  return (
    <div className="pr pg-games" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header style={{ position: "relative", background: "linear-gradient(#0e0518 0 72%, #32165c 72%)" }}>
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="games" />
        </div>
        <div className="wrap" style={{ paddingTop: "40px", paddingBottom: "56px" }} ref={topRef}>
          <h1 className="d d1" style={{ textAlign: "center" }}>
            Player one, ready?
          </h1>
          <p className="lead" style={{ textAlign: "center", margin: "16px auto 40px", maxWidth: "620px" }}>
            Submitted games will live here for everyone to play. These sample games show how it will feel.
          </p>
          <div className="arc">
            <div className="side" style={{ marginRight: "-30px", position: "relative", zIndex: 2 }}>
              <Robot who="SPARK" mood="star" over="wow" delay={1} />
            </div>
            <div className="cab nt">
              <MiniGame game={game} />
              <div className="row" style={{ justifyContent: "space-between", marginTop: "18px" }}>
                <div className="row" style={{ gap: "10px" }} role="group" aria-label="Choose a playable game">
                  {tabs.map((t) => (
                    <button
                      key={t.t}
                      type="button"
                      className={t.cls}
                      style={t.st}
                      onClick={t.go}
                      aria-pressed={t.on}
                    >
                      {t.t}
                    </button>
                  ))}
                </div>
                <span style={{ fontWeight: 600 }}>{by}</span>
              </div>
            </div>
            <div className="side" style={{ marginLeft: "-30px", position: "relative", zIndex: 2 }}>
              <Robot who="BYTE" mood="focus" over="happy" delay={2} />
            </div>
          </div>
        </div>
      </header>
      <section className="wrap" style={{ paddingTop: "90px", paddingBottom: "120px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "20px",
            alignItems: "center",
            marginBottom: "34px",
          }}
        >
          <h2 className="d d2" style={{ fontSize: "clamp(34px, 3.9cqw, 56px)" }}>
            All games
          </h2>
          <div className="row" style={{ gap: "10px" }} role="group" aria-label="Filter by genre">
            {filters.map((f) => (
              <button key={f.t} type="button" className={f.cls} onClick={f.go} aria-pressed={f.on}>
                {f.t}
              </button>
            ))}
          </div>
        </div>
        <div className="gm">
          {games.map((g) => (
            <article key={g.t} className={g.cls}>
              <div className="pic">
                <img
                  alt={g.alt}
                  src={g.img}
                  style={g.link ? { objectFit: "contain", background: "#4a1fc0" } : undefined}
                />
                {g.link ? (
                  <a
                    className="btn s wh nt pl"
                    style={{ "--n": "4px" }}
                    href={g.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Play
                  </a>
                ) : (
                  <button type="button" className="btn s wh nt pl" style={{ "--n": "4px" }} onClick={g.play}>
                    {g.pl}
                  </button>
                )}
              </div>
              <div
                style={{
                  padding: "20px 22px 22px",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "14px",
                  alignItems: "flex-end",
                }}
              >
                <div>
                  <h3 className="d d4">{g.t}</h3>
                  <p className="so sm" style={{ marginTop: "6px" }}>
                    {g.team}
                  </p>
                  <p className="mu sm">{g.genre}</p>
                </div>
                <button
                  type="button"
                  className={g.hv}
                  onClick={g.vote}
                  aria-pressed={g.voted}
                  aria-label={g.vl}
                >
                  <svg width="20" height="18" viewBox="0 0 7 6" aria-hidden="true">
                    <path d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z" fill="currentColor" />
                  </svg>
                  {g.n}
                </button>
              </div>
            </article>
          ))}
        </div>
        {empty && (
          <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
            <div style={{ width: "280px", margin: "0 auto" }}>
              <Robot who="GLITCH" mood="glitch" over="wink" />
            </div>
            <h3 className="d d3">No puzzle games yet</h3>
            <p className="lead" style={{ margin: "10px 0 22px" }}>
              Maybe that is your gap to fill.
            </p>
            <div className="row" style={{ justifyContent: "center" }}>
              <button type="button" className="btn vi nt" onClick={showAll}>
                Show all games
              </button>
              <Link className="btn nt" href="/register">
                Register free
              </Link>
            </div>
          </div>
        )}
      </section>
      <section style={{ background: "#ffc53a", color: "#1a0630" }}>
        <div
          className="wrap"
          style={{
            paddingTop: "50px",
            paddingBottom: "50px",
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <p className="d d3" style={{ maxWidth: "760px" }}>
            Hearts here are for practice. During public voting they decide the People&apos;s Choice Award.
          </p>
          <Link className="btn wh nt" href="/leaderboard">
            See the leaderboard
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
