export const PRIZE_POOL = 500000;

export interface Standing {
  team: string;
  city: string;
  game: string;
  /** Average from the judging panel, out of 100. */
  score: number;
  /** Public votes. */
  hearts: number;
}

export const STANDINGS: Standing[] = [
  { team: "The Debug Squad", city: "Lucknow", game: "Mango Rain", score: 94, hearts: 2410 },
  { team: "Chai Coders", city: "Kochi", game: "Monsoon Dash", score: 91, hearts: 2140 },
  { team: "Meter Down", city: "Chennai", game: "Auto Atlas", score: 89, hearts: 2030 },
  { team: "Pixel Pandas", city: "Pune", game: "Gravity Gully", score: 87, hearts: 1880 },
  { team: "Patang Party", city: "Ahmedabad", game: "Kite Kingdom", score: 84, hearts: 2655 },
  { team: "Team Baoli", city: "Jaipur", game: "Stepwell Star", score: 82, hearts: 1590 },
  { team: "Rhino Rockets", city: "Guwahati", game: "Tea Garden Tycoon", score: 79, hearts: 1240 },
  { team: "Snow Bytes", city: "Shimla", game: "Slide Hill", score: 76, hearts: 1105 },
];

/** Judges whose scores already make up each demo average, before yours is added. */
export const PANEL_SIZE = 3;

export const CRITERIA = ["Fun to play", "Original idea", "Smart use of AI", "Look and polish"] as const;

/** Four marks out of ten become one score out of 100. */
export const totalScore = (marks: number[] | undefined) =>
  Math.round((marks ?? []).reduce((sum, mark) => sum + mark, 0) * 2.5);

export type TeamStatus = "confirmed" | "check" | "incomplete" | "reminded";

export interface TeamRecord {
  name: string;
  from: string;
  players: number;
  status: TeamStatus;
}

export const TEAMS: TeamRecord[] = [
  { name: "Chai Coders", from: "Kochi, Kerala", players: 2, status: "incomplete" },
  { name: "The Debug Squad", from: "Lucknow, UP", players: 3, status: "confirmed" },
  { name: "Rhino Rockets", from: "Guwahati, Assam", players: 3, status: "check" },
  { name: "Pixel Pandas", from: "Pune, Maharashtra", players: 3, status: "confirmed" },
  { name: "Snow Bytes", from: "Shimla, HP", players: 3, status: "check" },
  { name: "Meter Down", from: "Chennai, TN", players: 3, status: "confirmed" },
];

export const TEAM_COUNT = 874;
export const STUDENT_COUNT = 2549;

export const STAGES = [
  "Registration",
  "Team check",
  "48-hour jam",
  "Submissions",
  "Judging and voting",
  "Winners",
] as const;

export const SIGN_UPS = [31, 28, 44, 52, 47, 39, 58, 71, 66, 80, 74, 92, 88, 104];

export const TOP_STATES: [string, number][] = [
  ["Maharashtra", 142],
  ["Uttar Pradesh", 118],
  ["Karnataka", 97],
  ["Tamil Nadu", 91],
  ["Kerala", 76],
  ["Assam", 48],
];

export const CLASSES = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);

export const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal",
];
