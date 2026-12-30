"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import "@/styles/nav.css";

const LINKS = [
  { id: "about", label: "About", href: "/about" },
  { id: "how", label: "How it works", href: "/how-it-works" },
  { id: "prizes", label: "Prizes", href: "/prizes" },
  { id: "rules", label: "Rules", href: "/rules" },
  { id: "games", label: "Games", href: "/games" },
  { id: "board", label: "Leaderboard", href: "/leaderboard" },
  { id: "faq", label: "FAQ", href: "/contact" },
] as const;

const BARS = "M0 0h24v4H0zM0 8h16v4H0zM0 16h24v4H0z";
const CROSS = "M4 2h4v3h3v3h2V5h3V2h4v4h-3v3h-3v2h3v3h3v4h-4v-3h-3v-3h-2v3H8v3H4v-4h3v-3h3V9H7V6H4z";

export function Nav({ active }: { active?: "home" | (typeof LINKS)[number]["id"] }) {
  const [open, setOpen] = useState(false);
  // Pages stay mounted after navigating away, so close the menu as this one is hidden.
  useLayoutEffect(() => () => setOpen(false), []);

  const links = LINKS.map((link) => ({ ...link, cur: active === link.id ? ("page" as const) : undefined }));
  const all = [{ label: "Home", href: "/" }, ...LINKS, { label: "My dashboard", href: "/dashboard" }];
  const icon = open ? CROSS : BARS;
  const toggle = () => setOpen(!open);

  return (
    <div className="pr nv" style={{ background: "transparent", overflow: "visible", color: "#ffffff" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "16px 24px 16px 28px",
          minHeight: "80px",
        }}
      >
        <Link
          href="/"
          aria-label="Pixel Rush home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginRight: "auto",
            minHeight: "44px",
          }}
        >
          <svg width="42" height="36" viewBox="0 0 42 36" aria-hidden="true">
            <path d="M12 0h18v6h6v12h-6v6H18v12h-6z" fill="#ff35c4" />
            <path d="M18 6h12v12H18z" fill="#190a2c" />
            <path d="M20 9h3v6h-3zM25 9h3v6h-3z" fill="#35d6ff" />
            <path d="M3 6h6v6H3zM0 18h6v6H0zM6 27h3v3H6z" fill="#8148ff" />
          </svg>
          <span
            className="d"
            style={{ fontSize: "22px", lineHeight: 1, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}
          >
            PIXEL <span className="rush">RUSH</span>
          </span>
        </Link>
        <nav
          className="only-l"
          aria-label="Main"
          style={{ display: "flex", alignItems: "center", gap: "2px" }}
        >
          {links.map((l) => (
            <Link key={l.label} className="nl" href={l.href} aria-current={l.cur}>
              {l.label}
              <b />
            </Link>
          ))}
        </nav>
        <div
          className="only-l"
          style={{ display: "flex", alignItems: "center", gap: "12px", marginLeft: "8px" }}
        >
          <Link className="nl" href="/login">
            Log in
            <b />
          </Link>
          <Link className="btn s nt" style={{ "--n": "4px" }} href="/register">
            Register free
          </Link>
        </div>
        <button
          type="button"
          className="only-s nt"
          onClick={toggle}
          aria-expanded={open}
          aria-label="Menu"
          style={{
            "--n": "4px",
            width: "52px",
            height: "48px",
            border: 0,
            background: "#ff35c4",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="24" height="20" viewBox="0 0 24 20" aria-hidden="true">
            <path d={icon} fill="#1a0630" />
          </svg>
        </button>
      </div>
      {open && (
        <nav
          aria-label="Menu"
          style={{
            position: "absolute",
            zIndex: 40,
            left: "12px",
            right: "12px",
            top: "84px",
            background: "#241040",
            borderRadius: "24px",
            padding: "14px 22px 24px",
            boxShadow: "0 30px 80px rgba(0,0,0,.6)",
          }}
        >
          {all.map((l) => (
            <Link key={l.label} className="mm" href={l.href}>
              {l.label}
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M4 0h3v3h3v3h3v2h-3v3H7v3H4v-3h3V8h3V6H7V3H4z" fill="#ff35c4" />
              </svg>
            </Link>
          ))}
          <Link className="btn nt" style={{ width: "100%", marginTop: "20px" }} href="/register">
            Register free
          </Link>
        </nav>
      )}
    </div>
  );
}
