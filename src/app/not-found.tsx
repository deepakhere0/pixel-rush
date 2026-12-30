import Link from "next/link";
import { FullState } from "@/components/full-state";

export default function NotFound() {
  return (
    <FullState background="#4a1fc0" who="GLITCH" mood="wink" over="glitch">
      <h1 className="d d3">Nothing at this address</h1>
      <p style={{ margin: "14px 0 24px" }}>The page moved, or the link is missing a letter.</p>
      <Link className="btn nt" href="/">
        Back to the start
      </Link>
    </FullState>
  );
}
