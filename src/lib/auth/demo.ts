"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { HOME_FOR, isDemoMode, type Role } from "./config";
import { DEMO_COOKIE, getDemoRole } from "./session";

const isRole = (value: unknown): value is Role => typeof value === "string" && Object.hasOwn(HOME_FOR, value);

const setRole = async (role: Role) =>
  (await cookies()).set(DEMO_COOKIE, role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

/** The role picker on the login page. It asks for no password: a demo role only ever opens sample data. */
export async function chooseDemoRole(form: FormData) {
  const role = form.get("role");
  if (!isDemoMode() || !isRole(role)) redirect("/login");
  await setRole(role);
  redirect(HOME_FOR[role]);
}

/** Lets someone who just made a practice team go straight to the student dashboard. */
export async function startDemoStudent() {
  if (isDemoMode() && !(await getDemoRole())) await setRole("student");
}
