import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { appUrl, googleConfig } from "@/lib/auth/config";

const random = () => Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64url");

/** Starts Google sign-in. Without credentials, it goes back to the login page, which says so. */
export async function GET(request: Request) {
  const base = appUrl(request);
  const google = googleConfig();
  if (!google) return NextResponse.redirect(new URL("/login?error=setup", base));

  const flow = { state: random(), nonce: random(), verifier: random() };
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(flow.verifier));
  (await cookies()).set("pr_oauth", JSON.stringify(flow), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth/google",
    maxAge: 600,
  });

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({
    client_id: google.clientId,
    redirect_uri: `${base}/api/auth/google/callback`,
    response_type: "code",
    scope: "openid email profile",
    state: flow.state,
    nonce: flow.nonce,
    code_challenge: Buffer.from(digest).toString("base64url"),
    code_challenge_method: "S256",
    prompt: "select_account",
  }).toString();
  return NextResponse.redirect(url);
}
