import type { ReactNode } from "react";
import { Robot } from "@/components/robot";
import type { Mood, RobotName } from "@/data/robots";
import "@/styles/ds-states.css";

interface FullStateProps {
  background: string;
  who: RobotName;
  mood: Mood;
  over: Mood;
  children: ReactNode;
}

/** A whole-screen version of the loading, empty and error states. */
export function FullState({ background, who, mood, over, children }: FullStateProps) {
  return (
    <div
      className="pr pg-ds-states"
      style={{ background, color: "#ffffff", minHeight: "100vh", display: "grid" }}
    >
      <div className="wrap sx" style={{ gridTemplateColumns: "minmax(0,1fr)", maxWidth: "860px" }}>
        <section>
          <div className="two">
            <div>{children}</div>
            <Robot who={who} mood={mood} over={over} />
          </div>
        </section>
      </div>
    </div>
  );
}

export function LoadingState() {
  return (
    <FullState background="#0b4f94" who="BYTE" mood="focus" over="happy">
      <h1 className="d d3">Warming up the arcade</h1>
      <div
        className="nt"
        style={{ "--n": "4px", background: "#0e0518", height: "36px", margin: "22px 0 14px" }}
      >
        <div
          style={{
            height: "100%",
            width: "72%",
            background: "repeating-linear-gradient(90deg, #35d6ff 0 18px, #1badd6 18px 22px)",
            animation: "ds-ld 4s ease-out infinite",
          }}
        />
      </div>
    </FullState>
  );
}
