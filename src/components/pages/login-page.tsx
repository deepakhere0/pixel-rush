import Link from "next/link";
import { SidePage } from "@/components/side-page";
import { chooseDemoRole } from "@/lib/auth/demo";
import type { Role } from "@/lib/auth/config";
import "@/styles/login.css";

const ERRORS: Record<string, string> = {
  google: "Google sign-in did not finish. Please try again.",
  setup: "Google sign-in is not set up on this site yet.",
  role: "Your account cannot open that page. Sign in with another account.",
};

const ROLES: { role: Role; title: string; about: string; image: string; ground: string }[] = [
  {
    role: "student",
    title: "Student",
    about: "Quests, team and submission",
    image: "/assets/robots/pixi.webp",
    ground: "#8a0a6b",
  },
  {
    role: "judge",
    title: "Judge",
    about: "Play and score the games",
    image: "/assets/robots/trophy.webp",
    ground: "#8a4b00",
  },
  {
    role: "organiser",
    title: "Organiser",
    about: "Teams, dates and news",
    image: "/assets/robots/byte.webp",
    ground: "#0b4f94",
  },
];

interface LoginPageProps {
  demo: boolean;
  googleReady: boolean;
  /** The area the visitor tried to open. */
  wanted?: string;
  error?: string;
}

export function LoginPage({ demo, googleReady, wanted, error }: LoginPageProps) {
  const problem = error && Object.hasOwn(ERRORS, error) ? ERRORS[error] : "";
  const area = demo ? ROLES.find(({ role }) => role === wanted) : undefined;
  const say = problem
    ? "Oops, that did not work."
    : area
      ? `That area needs the ${area.title.toLowerCase()} role.`
      : demo
        ? "Who are you today?"
        : "Welcome back! Ready to build?";

  return (
    <SidePage who="PIXI" mood={problem ? "wow" : area ? "wink" : "happy"} say={say} background="#5a1fb8">
      <h1 className="d d2">{demo ? "Choose a role" : "Log in"}</h1>
      <p className="lead" style={{ margin: "14px 0 30px" }}>
        {demo
          ? "Each role opens a different area, filled with sample data. No password needed."
          : "Use the Google account you registered with."}
      </p>
      {problem && (
        <p className="err" role="alert" style={{ marginBottom: "20px", fontSize: "18px" }}>
          {problem}
        </p>
      )}
      {demo && (
        <form action={chooseDemoRole} className="roles">
          {ROLES.map(({ role, title, about, image, ground }) => (
            <button
              key={role}
              type="submit"
              name="role"
              value={role}
              className={role === wanted ? "role on" : "role"}
            >
              <span className="face" style={{ background: ground }}>
                <img alt="" src={image} />
              </span>
              <span>
                <b className="d d4">{title}</b>
                <span className="so">{about}</span>
              </span>
              <svg width="16" height="24" viewBox="0 0 4 6" aria-hidden="true">
                <path d="M0 0h1v1h1v1h1v1h1v0H3v1H2v1H1v1H0V5h1V4h1V2H1V1H0z" fill="#ff35c4" />
              </svg>
            </button>
          ))}
        </form>
      )}
      {googleReady ? (
        // A plain link: this address answers with a redirect, so it must not be prefetched.
        <a className={demo ? "btn s wh nt" : "btn wh nt"} href="/api/auth/google">
          <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.2z"
            />
            <path
              fill="#34A853"
              d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.9-12.3-9.1H4.4v5.7C8 41.1 15.4 46 24 46z"
            />
            <path fill="#FBBC05" d="M11.7 28.2a13.2 13.2 0 0 1 0-8.4v-5.7H4.4a22 22 0 0 0 0 19.8l7.3-5.7z" />
            <path
              fill="#EA4335"
              d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.1 29.9 2 24 2 15.4 2 8 6.9 4.4 14.1l7.3 5.7c1.8-5.2 6.6-9 12.3-9z"
            />
          </svg>
          Continue with Google
        </a>
      ) : (
        <p className="mu">Google sign-in is not connected yet.</p>
      )}
      <div className="row" style={{ marginTop: "34px", gap: "28px" }}>
        <Link className="lnk" href="/register">
          {demo ? "Try the registration form" : "Register a new team"}
        </Link>
        <Link className="lnk" href="/join">
          Join with a team code
        </Link>
      </div>
    </SidePage>
  );
}
