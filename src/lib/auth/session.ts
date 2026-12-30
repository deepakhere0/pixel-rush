import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify, SignJWT } from "jose";
import { HOME_FOR, isDemoMode, type Role } from "./config";

const COOKIE = "pr_session";
export const DEMO_COOKIE = "pr_demo";
const WEEK = 60 * 60 * 24 * 7;

export interface Session {
  name: string;
  email: string;
  role: Role;
}

const secret = () => {
  const value = process.env.AUTH_SECRET;
  return value ? new TextEncoder().encode(value) : null;
};

export async function createSession(session: Session) {
  const key = secret();
  if (!key) throw new Error("AUTH_SECRET is not set");
  const token = await new SignJWT({ ...session })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: WEEK,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
  jar.delete(DEMO_COOKIE);
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  const key = secret();
  if (!token || !key) return null;
  try {
    const { payload } = await jwtVerify<Session>(token, key, { algorithms: ["HS256"] });
    return { name: payload.name, email: payload.email, role: payload.role };
  } catch {
    return null;
  }
}

/** The role picked on the login page. Always null once demo mode is off, whatever the cookie says. */
export async function getDemoRole(): Promise<Role | null> {
  const role = (await cookies()).get(DEMO_COOKIE)?.value;
  return isDemoMode() && role && Object.hasOwn(HOME_FOR, role) ? (role as Role) : null;
}

/** Guards a dashboard. Organisers can open every view. Returns null for a visitor with only a demo role. */
export async function requireRole(role: Role): Promise<Session | null> {
  const opens = (held: Role | undefined | null) => held === role || held === "organiser";
  const session = await getSession();
  if (session && opens(session.role)) return session;
  if (opens(await getDemoRole())) return null;
  if (isDemoMode()) redirect(`/login?as=${role}`);
  redirect(session ? "/login?error=role" : "/login");
}
