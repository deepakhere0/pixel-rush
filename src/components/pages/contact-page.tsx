"use client";

import { useState } from "react";
import { Footer } from "@/components/footer";
import { GridGlow } from "@/components/grid-glow";
import { Nav } from "@/components/nav";
import { Robot } from "@/components/robot";
import { PracticeNote } from "@/components/sample-note";
import { SAMPLE_DATA, type ContactDetails } from "@/config/site";
import { sendMessage } from "@/lib/store";
import { isEmail } from "@/lib/validate";
import "@/styles/contact.css";

const FAQ = [
  [
    "Do I need to know coding?",
    "No. You can describe your game to an AI tool in normal words and build from there. If you do code, that is welcome too.",
  ],
  ["Does it cost anything?", "No. Registration is free."],
  ["Which classes can take part?", "All school classes, from anywhere in India."],
  ["How big is a team?", "Three students. Each team registers together with one team name."],
  ["Which AI tools can we use?", "Any AI tool you like, and more than one if it helps."],
  [
    "What kind of game should we make?",
    "Any genre. Racing, puzzle, story, quiz, sports, or something nobody has a name for yet.",
  ],
  [
    "What do we submit?",
    "A playable game link, your GitHub link and a demo video, all before the 48 hours end.",
  ],
  ["When does it start?", "The competition date will be announced. Register now and we will email you."],
  [
    "Who picks the winners?",
    "Professional game developers judge the submissions. Public voting decides a separate People's Choice Award.",
  ],
  ["What is the prize?", "The total prize pool is ₹5,00,000. How it is divided will be announced."],
];

export function ContactPage({ contact }: { contact: ContactDetails }) {
  const [q, setQuery] = useState("");
  const [open, setOpen] = useState(0);
  const [n, setName] = useState("");
  const [e, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  const needle = q.trim().toLowerCase();
  const found = FAQ.filter((entry) => entry.join("").toLowerCase().includes(needle));
  const none = !found.length;
  const mood = none ? "wow" : needle ? "focus" : "open";
  const say = none
    ? "Hmm. That one is new to me."
    : needle
      ? `I found ${found.length} ${found.length === 1 ? "answer" : "answers"}.`
      : "BYTE has read every rule twice. Tap a question.";
  const setQ = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    setOpen(0);
  };
  const clear = () => setQuery("");
  const items = found.map(([question, answer], i) => ({
    q: question,
    a: answer,
    on: open === i,
    cls: `it${open === i ? " op" : ""}`,
    go: () => setOpen(open === i ? -1 : i),
  }));

  const nameOk = n.trim().length > 1;
  const emailOk = isEmail(e);
  const nBad = tried && !nameOk;
  const eBad = tried && !emailOk;
  const nc = `in${nBad ? " bad" : ""}`;
  const ec = `in${eBad ? " bad" : ""}`;
  const setN = (event: React.ChangeEvent<HTMLInputElement>) => setName(event.target.value);
  const setE = (event: React.ChangeEvent<HTMLInputElement>) => setEmail(event.target.value);
  const form = !sent;
  const pm = sent ? "love" : tried ? "wow" : "happy";
  const send = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!nameOk || !emailOk) return setTried(true);
    const fields = new FormData(event.currentTarget);
    // The demo keeps no personal details.
    if (!SAMPLE_DATA)
      sendMessage({
        name: n.trim(),
        email: e.trim(),
        role: String(fields.get("role")),
        question: String(fields.get("question")),
      });
    setSent(true);
    setTried(false);
  };
  const again = () => setSent(false);

  return (
    <div className="pr pg-contact" style={{ background: "#190a2c", color: "#ffffff" }}>
      <header style={{ position: "relative" }}>
        <GridGlow />
        <div style={{ position: "relative", zIndex: 5 }}>
          <Nav active="faq" />
        </div>
        <div className="wrap" style={{ position: "relative", paddingTop: "60px", paddingBottom: "60px" }}>
          <h1 className="d d1">Ask us anything</h1>
          <div className="f" style={{ maxWidth: "720px", marginTop: "34px" }}>
            <label htmlFor="fs">Search the questions</label>
            <input
              id="fs"
              className="in"
              style={{ minHeight: "72px", fontSize: "22px" }}
              type="search"
              placeholder="Try team, AI or prize"
              value={q}
              onChange={setQ}
            />
          </div>
        </div>
      </header>
      <section className="wrap fq" style={{ paddingTop: "20px", paddingBottom: "120px" }}>
        <div className="sd">
          <div>
            <Robot who="BYTE" mood={mood} over="happy" />
          </div>
          <p className="lead" aria-live="polite">
            {say}
          </p>
        </div>
        <div>
          {items.map((i) => (
            <div key={i.q} className={i.cls}>
              <h2>
                <button type="button" className="qq" onClick={i.go} aria-expanded={i.on}>
                  {i.q}
                  <span className="pm nt" style={{ "--n": "4px" }}>
                    <svg width="20" height="20" viewBox="0 0 5 5" aria-hidden="true">
                      <path d="M2 0h1v2h2v1H3v2H2V3H0V2h2z" fill="#ffffff" />
                    </svg>
                  </span>
                </button>
              </h2>
              {i.on && <p className="an">{i.a}</p>}
            </div>
          ))}
          {none && (
            <div style={{ padding: "30px 0" }}>
              <h2 className="d d3">Nothing matches that yet</h2>
              <p className="lead" style={{ margin: "10px 0 20px" }}>
                Send it to us below and a real person will answer.
              </p>
              <button type="button" className="btn vi nt" onClick={clear}>
                Clear the search
              </button>
            </div>
          )}
        </div>
      </section>
      <section className="ct">
        <div style={{ padding: "80px 60px 0", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <h2 className="d d2">Still stuck? Write to us.</h2>
          <dl style={{ display: "grid", gap: "18px", marginTop: "30px", fontSize: "20px", lineHeight: 1.35 }}>
            <div>
              <dt style={{ fontWeight: 700 }}>Email</dt>
              <dd style={{ overflowWrap: "anywhere" }}>
                {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "To be announced"}
              </dd>
            </div>
            <div>
              <dt style={{ fontWeight: 700 }}>Phone or WhatsApp</dt>
              <dd>
                {contact.phone ? (
                  <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a>
                ) : (
                  "To be announced"
                )}
              </dd>
            </div>
          </dl>
          <div style={{ width: "460px", maxWidth: "100%", margin: "auto auto -90px" }}>
            <Robot who="PIXI" mood={pm} over="love" />
          </div>
        </div>
        <div className="fm">
          {form && (
            <form onSubmit={send} noValidate style={{ display: "grid", gap: "22px" }}>
              <PracticeNote />
              <div className="f">
                <label htmlFor="nm">Your name</label>
                <input id="nm" className={nc} value={n} onChange={setN} placeholder="First name is fine" />
                {nBad && (
                  <span className="err" role="alert">
                    Tell us what to call you.
                  </span>
                )}
              </div>
              <div className="f">
                <label htmlFor="iam">I am a</label>
                <select id="iam" name="role" className="in">
                  <option>Student</option>
                  <option>Parent or guardian</option>
                  <option>Teacher or school</option>
                  <option>Judge or partner</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="ce">Email for our reply</label>
                <input
                  id="ce"
                  type="email"
                  className={ec}
                  value={e}
                  onChange={setE}
                  placeholder="name@example.com"
                />
                {eBad && (
                  <span className="err" role="alert">
                    We need a full email address to reply to you.
                  </span>
                )}
              </div>
              <div className="f">
                <label htmlFor="ms">Your question</label>
                <textarea
                  id="ms"
                  name="question"
                  className="in"
                  rows={4}
                  style={{ resize: "vertical" }}
                  placeholder="Ask in your own words"
                ></textarea>
              </div>
              <button type="submit" className="btn nt" style={{ justifySelf: "start" }}>
                Send my question
              </button>
            </form>
          )}
          {sent && (
            <div
              style={{
                minHeight: "460px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
              }}
            >
              <img className="spin" alt="" src="/assets/props/rocket.webp" style={{ height: "200px" }} />
              <h3 className="d d2" style={{ margin: "26px 0 12px" }}>
                {SAMPLE_DATA ? "That works!" : "Sent!"}
              </h3>
              <p className="lead" style={{ marginBottom: "24px" }}>
                {SAMPLE_DATA
                  ? `Thanks, ${n}. This is a demo, so your message was not sent.`
                  : `Thanks, ${n}. We will reply by email.`}
              </p>
              <button type="button" className="btn vi nt" onClick={again}>
                Ask something else
              </button>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
