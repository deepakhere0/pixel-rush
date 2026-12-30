import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { appUrl, googleConfig, HOME_FOR, roleFor } from "@/lib/auth/config";
import { createSession } from "@/lib/auth/session";

const googleKeys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));

export async function GET(request: Request) {
  const base = appUrl(request);
  const fail = () => NextResponse.redirect(new URL("/login?error=google", base));
  const google = googleConfig();
  const params = new URL(request.url).searchParams;
  const code = params.get("code");
  const jar = await cookies();
  const saved = jar.get("pr_oauth")?.value;
  jar.delete({ name: "pr_oauth", path: "/api/auth/google" });
  if (!google || !code || !saved) return fail();

  try {
    const flow = JSON.parse(saved) as { state: string; nonce: string; verifier: string };
    if (params.get("state") !== flow.state) return fail();

    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: google.clientId,
        client_secret: google.clientSecret,
        code,
        code_verifier: flow.verifier,
        grant_type: "authorization_code",
        redirect_uri: `${base}/api/auth/google/callback`,
      }),
    });
    if (!response.ok) return fail();
    const { id_token: idToken } = (await response.json()) as { id_token: string };

    const { payload } = await jwtVerify(idToken, googleKeys, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: google.clientId,
    });
    const { email, name } = payload;
    if (payload.nonce !== flow.nonce || payload.email_verified !== true || typeof email !== "string")
      return fail();

    const role = roleFor(email);
    await createSession({ email, role, name: typeof name === "string" ? name : email.split("@")[0] });
    return NextResponse.redirect(new URL(HOME_FOR[role], base));
  } catch (error) {
    console.error("Google sign-in failed", error);
    return fail();
  }
}
