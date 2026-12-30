export type PlayableKey = "dash" | "flip" | "catch";
export const GENRES = ["Runner", "Arcade", "Adventure", "Racing", "Puzzle"] as const;
export type Genre = (typeof GENRES)[number];

export interface Game {
  title: string;
  team: string;
  city: string;
  genre: Genre;
  cover: string;
  alt: string;
  /** The built-in mini game that plays for this entry, when there is one. */
  playable?: PlayableKey;
  /** Hearts shown on the gallery card. */
  hearts: number;
  about: string;
  /** Set for entries sent from the student dashboard. */
  link?: string;
}

export const GAMES: Game[] = [
  {
    title: "Monsoon Dash",
    team: "Chai Coders",
    city: "Kochi",
    genre: "Runner",
    cover: "/assets/games/monsoon-dash.webp",
    alt: "An umbrella over a bright blocky path in the rain",
    playable: "dash",
    hearts: 214,
    about: "You run to school in the rain and jump over crates. Farhan tested it on his grandfather, who scored 60.",
  },
  {
    title: "Gravity Gully",
    team: "Pixel Pandas",
    city: "Pune",
    genre: "Arcade",
    cover: "/assets/games/gravity-gully.webp",
    alt: "A robot ball floating between two rows of glowing tiles",
    playable: "flip",
    hearts: 188,
    about: "One button flips gravity. We tried two buttons first and everyone got confused.",
  },
  {
    title: "Mango Rain",
    team: "The Debug Squad",
    city: "Lucknow",
    genre: "Arcade",
    cover: "/assets/games/mango-rain.webp",
    alt: "Mangoes falling into a basket",
    playable: "catch",
    hearts: 241,
    about: "We made the mangoes fall faster every ten seconds, because that is how summer feels at our nani's house.",
  },
  {
    title: "Kite Kingdom",
    team: "Patang Party",
    city: "Ahmedabad",
    genre: "Adventure",
    cover: "/assets/games/kite-kingdom.webp",
    alt: "Colourful kites above rooftops",
    hearts: 176,
    about: "Fly your kite over the rooftops and rescue the ones stuck in trees.",
  },
  {
    title: "Auto Atlas",
    team: "Meter Down",
    city: "Chennai",
    genre: "Racing",
    cover: "/assets/games/auto-atlas.webp",
    alt: "A green and yellow auto rickshaw on a road",
    hearts: 203,
    about: "Drive an auto to places around the city. The meter always works in our game.",
  },
  {
    title: "Stepwell Star",
    team: "Team Baoli",
    city: "Jaipur",
    genre: "Adventure",
    cover: "/assets/games/stepwell-star.webp",
    alt: "A star glowing at the bottom of a colourful stepwell",
    hearts: 159,
    about: "Climb down a stepwell and light the star at the bottom.",
  },
];

/** Entries without their own mini game borrow one, in gallery order, so every card opens something. */
export const playableFor = (game: Game, index: number): PlayableKey =>
  game.playable ?? (["dash", "flip", "catch"] as const)[index % 3];
