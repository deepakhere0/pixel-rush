import { SAMPLE_DATA } from "@/config/site";
import "@/styles/sample-note.css";

/** The strip above every page while the site shows sample data. */
export function SampleBanner() {
  if (!SAMPLE_DATA) return null;
  return (
    <aside className="sample-banner" aria-label="About this demo">
      <b>Demo preview.</b> Teams, scores and games are sample data. Entries are not open yet.
    </aside>
  );
}

/** Shown on forms that would collect personal details on the real site. */
export function PracticeNote() {
  if (!SAMPLE_DATA) return null;
  return (
    <p className="practice-note">
      <b>Practice form.</b> Use made-up names and a made-up email. Nothing you type is sent.
    </p>
  );
}
