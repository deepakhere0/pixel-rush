import Link from "next/link";
import type { ReactNode } from "react";
import { Robot } from "@/components/robot";
import type { Mood, RobotName } from "@/data/robots";
import "@/styles/register.css";

interface SidePageProps {
  who: RobotName;
  mood: Mood;
  say: string;
  background: string;
  children: ReactNode;
}

/** The registration layout, a talking robot beside a form, for the other short tasks. */
export function SidePage({ who, mood, say, background, children }: SidePageProps) {
  return (
    <div className="pr pg-register" style={{ background: "#190a2c", color: "#ffffff" }}>
      <div className="rg">
        <div className="lf" style={{ background }}>
          <div
            style={{
              padding: "28px 40px 0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <Link
              className="d"
              href="/"
              style={{
                fontSize: "24px",
                color: "#ffffff",
                textDecoration: "none",
                minHeight: "44px",
                display: "flex",
                alignItems: "center",
              }}
            >
              PIXEL&nbsp;RUSH
            </Link>
            <Link className="lnk" href="/" style={{ fontSize: "16px", whiteSpace: "nowrap" }}>
              Back to site
            </Link>
          </div>
          <div style={{ marginTop: "auto", padding: "34px 40px 0" }}>
            <div className="bub" aria-live="polite">
              {say}
            </div>
          </div>
          <div className="rb3" style={{ width: "620px", maxWidth: "105%", margin: "10px auto -90px" }}>
            <Robot who={who} mood={mood} over="love" />
          </div>
        </div>
        <div className="rt">
          <div style={{ margin: "auto 0" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}
