import "server-only";

export type Role = "student" | "judge" | "organiser";

const list = (value: string | undefined) =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

/** Demo mode is on unless DEMO_MODE is exactly "false". It lets visitors pick a role on the login page. */
export const isDemoMode = () => process.env.DEMO_MODE !== "false";

export function googleConfig() {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, AUTH_SECRET } = process.env;
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !AUTH_SECRET) return null;
  return { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET };
}

/** Public address of this deployment. Set APP_URL when running behind a proxy. */
export const appUrl = (request: Request) => process.env.APP_URL ?? new URL(request.url).origin;

export function roleFor(email: string): Role {
  const address = email.toLowerCase();
  if (list(process.env.ORGANISER_EMAILS).includes(address)) return "organiser";
  if (list(process.env.JUDGE_EMAILS).includes(address)) return "judge";
  return "student";
}

export const HOME_FOR: Record<Role, string> = { student: "/dashboard", judge: "/judge", organiser: "/admin" };
