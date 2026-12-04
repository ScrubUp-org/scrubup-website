import Link from "next/link";
import type { Metadata } from "next";
import { Stories } from "@/components/Stories";
import { tvShows } from "@/data/content";

export const metadata: Metadata = { title: "Hear" };

export default function HearPage() {
  return (
    <div className="view">
      <section className="band ptitle">
        <div className="wrap">
          <span className="k">Hear</span>
          <h1>Real stories from people on the path</h1>
          <p className="lead">
            What students, pre-meds, med students and doctors actually did, what surprised them and what they&apos;d
            tell you.
          </p>
        </div>
      </section>
      <section className="band sec">
        <div className="wrap">
          <Stories />
        </div>
      </section>
      <section className="band sec sunny" id="tv">
        <div className="wrap">
          <h2>Doctor&apos;s life: like on TV?</h2>
          <p className="intro">
            We love medical shows too. So we&apos;re asking real med students and doctors what these shows get right,
            and what they get totally wrong.
          </p>
          <div className="grid4">
            {tvShows.map(([show, kind, questions]) => (
              <div className="tvc" key={show}>
                <div className="scr">
                  <TvIcon />
                  {show}
                </div>
                <span className="pill">{kind}</span>
                <b style={{ fontFamily: "var(--font-fredoka),sans-serif", fontWeight: 600 }}>
                  Questions we&apos;ll ask
                </b>
                <ul>
                  {questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
                <p className="soon">Coming soon: a real med student&apos;s take</p>
              </div>
            ))}
          </div>
          <div className="cta">
            <a className="btn primary" href="#contact">
              I&apos;m a med student or doctor: count me in
            </a>
            <Link href="/discuss" className="btn line">
              Ask a med student
            </Link>
          </div>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap">
          <h2>Got a story? Tell it.</h2>
          <p className="intro">
            Wherever you are on the path, your story could be exactly what another student needs to hear.
          </p>
          <div className="cta">
            <a className="btn primary" href="#contact">
              Share your story
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function TvIcon() {
  return (
    <svg width="34" height="28" viewBox="0 0 34 28" aria-hidden="true">
      <rect x="1" y="4" width="32" height="23" rx="5" fill="#2563c9" />
      <path
        d="M5 16h6l2-5 3 9 2-6 2 2h9"
        fill="none"
        stroke="#ff6b4a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 4 8 0M22 4l4-4" stroke="#ffc93c" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
