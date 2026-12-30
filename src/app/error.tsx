"use client";

import { FullState } from "@/components/full-state";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <FullState background="#0e0518" who="GLITCH" mood="glitch" over="wink">
      <h1 className="d d3">We tripped over a cable</h1>
      <p className="so" style={{ margin: "14px 0 24px" }}>
        This one is on us. Your work is saved. Try again in a minute.
      </p>
      <button type="button" className="btn nt" onClick={reset}>
        Try again
      </button>
    </FullState>
  );
}
