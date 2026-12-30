"use client";

import Link from "next/link";
import { formatDate } from "@/lib/selectors";
import { useAppState } from "@/lib/store";
import "@/styles/footer.css";

export function Footer() {
  const { date } = useAppState().organiser;
  return (
    <div className="pr ft" style={{ background: "#0e0518", color: "#ffffff" }}>
      <div className="wrap" style={{ paddingTop: "64px", paddingBottom: "32px" }}>
        <div className="cols">
          <div>
            <div className="d d3">
              PIXEL <span className="rush">RUSH</span>
            </div>
            <p className="so" style={{ marginTop: "14px", maxWidth: "380px" }}>
              India&apos;s AI Game Development Championship for School Students. Free, online and open to
              every class.
            </p>
          </div>
          <nav aria-label="Compete" style={{ display: "flex", flexDirection: "column" }}>
            <span className="mu sm" style={{ marginBottom: "6px" }}>
              Compete
            </span>
            <Link href="/about">About</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/rules">Rules</Link>
            <Link href="/register">Register free</Link>
          </nav>
          <nav aria-label="Explore" style={{ display: "flex", flexDirection: "column" }}>
            <span className="mu sm" style={{ marginBottom: "6px" }}>
              Explore
            </span>
            <Link href="/prizes">Prizes</Link>
            <Link href="/games">Games</Link>
            <Link href="/leaderboard">Leaderboard</Link>
            <Link href="/contact">Contact and FAQ</Link>
          </nav>
          <nav aria-label="Log in as" style={{ display: "flex", flexDirection: "column" }}>
            <span className="mu sm" style={{ marginBottom: "6px" }}>
              Log in as
            </span>
            <Link href="/dashboard">Student</Link>
            <Link href="/judge">Judge</Link>
            <Link href="/admin">Organiser</Link>
          </nav>
        </div>
        <div
          className="row mu sm"
          style={{
            justifyContent: "space-between",
            marginTop: "40px",
            paddingTop: "22px",
            borderTop: "1px solid #3a2168",
          }}
        >
          <span>
            Pixel Rush.{" "}
            {date ? `The Game Jam starts on ${formatDate(date)}.` : "Competition date to be announced."}
          </span>
          <span>Made for students across India</span>
        </div>
      </div>
    </div>
  );
}
