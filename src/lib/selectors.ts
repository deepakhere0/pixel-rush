import { GAMES, type Game } from "@/data/games";
import { PANEL_SIZE, STANDINGS, totalScore, type Standing } from "@/data/competition";
import { ROBOTS } from "@/data/robots";
import { SEED_MARKS, type AppState } from "@/lib/store";

/** The sample games plus the visitor's own entry, once they publish it. */
export function allGames({ team, submission }: AppState): Game[] {
  const { published, links, sent } = submission;
  if (!published || !sent) return GAMES;
  return [
    ...GAMES,
    {
      title: published.title,
      team: team.name,
      city: team.place,
      genre: published.genre,
      cover: ROBOTS[team.mascot].cutout,
      alt: `${team.mascot}, the mascot of ${team.name}`,
      hearts: 0,
      about: `Built by ${team.players.map((player) => player.name).join(", ")}.`,
      link: links[0],
    },
  ];
}

const isSeed = (title: string, marks: number[]) => SEED_MARKS[title]?.join() === marks.join();

/** Demo standings with this visitor's heart and, if they scored a game as a judge, their marks added in. */
export function standings(state: AppState): Standing[] {
  const { marks, saved } = state.judging;
  return STANDINGS.map((row) => {
    const mine = marks[row.game];
    const counts = saved[row.game] && mine && !isSeed(row.game, mine);
    return {
      ...row,
      hearts: row.hearts + (state.votes[row.game] ? 1 : 0),
      score: counts ? Math.round((row.score * PANEL_SIZE + totalScore(mine)) / (PANEL_SIZE + 1)) : row.score,
    };
  });
}

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
