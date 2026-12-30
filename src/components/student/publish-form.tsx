"use client";

import Link from "next/link";
import { useState } from "react";
import { SAMPLE_DATA } from "@/config/site";
import { GAMES, GENRES, type Genre } from "@/data/games";
import { updateSubmission, useAppState } from "@/lib/store";

/** After the three links are in, a team can name its game and put it in the gallery and the judging queue. */
export function PublishForm() {
  const { published } = useAppState().submission;
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState<Genre>("Arcade");
  const name = title.trim();
  const taken = GAMES.some((game) => game.title.toLowerCase() === name.toLowerCase());

  if (published) {
    return (
      <div className="pan" style={{ marginTop: "24px" }}>
        <h3 className="d d4">{published.title} is in the gallery</h3>
        <p className="so" style={{ margin: "8px 0 14px" }}>
          {SAMPLE_DATA
            ? "Only you can see it, in this browser. Try giving it a heart or scoring it as a judge."
            : "Players can give it hearts, and the judge can score it."}
        </p>
        <div className="row">
          <Link className="btn s nt" style={{ "--n": "4px" }} href="/games">
            See it in the gallery
          </Link>
          <button type="button" className="lnk" onClick={() => updateSubmission({ published: null })}>
            Take it down
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="pan"
      style={{ marginTop: "24px" }}
      onSubmit={(event) => {
        event.preventDefault();
        if (name.length > 1 && !taken) updateSubmission({ published: { title: name, genre } });
      }}
    >
      <h3 className="d d4">Put your game in the gallery</h3>
      <div className="row" style={{ alignItems: "flex-end", marginTop: "14px" }}>
        <div className="f" style={{ flex: "1 1 200px" }}>
          <label htmlFor="game-title">Game name</label>
          <input
            id="game-title"
            className={`in${taken ? " bad" : ""}`}
            maxLength={24}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="For example, Pickle Panic"
          />
        </div>
        <div className="f" style={{ flex: "0 1 150px" }}>
          <label htmlFor="game-genre">Genre</label>
          <select
            id="game-genre"
            className="in"
            value={genre}
            onChange={(event) => setGenre(event.target.value as Genre)}
          >
            {GENRES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="btn nt"
          style={{ minHeight: "56px" }}
          disabled={name.length < 2 || taken}
        >
          Publish
        </button>
      </div>
      {taken && (
        <p className="err" role="alert" style={{ marginTop: "10px" }}>
          Another team already uses that name.
        </p>
      )}
    </form>
  );
}
