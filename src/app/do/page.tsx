import type { Metadata } from "next";
import { experiences } from "@/data/content";

export const metadata: Metadata = { title: "Do" };

export default function DoPage() {
  return (
    <div className="view">
      <section className="band ptitle">
        <div className="wrap">
          <span className="k">Do</span>
          <h1>Get some real experience</h1>
          <p className="lead">
            How to find research, shadowing and volunteering, and a place to share opportunities so the next student can
            find them too.
          </p>
        </div>
      </section>
      <section className="band sec">
        <div className="wrap">
          <div>
            {experiences.map(([name, where, tips]) => (
              <div className="track" key={name}>
                <div className="t">
                  <i></i>
                  {name}
                </div>
                <div>
                  <h3>Where to find it</h3>
                  <ul>
                    {where.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Tips</h3>
                  <ul>
                    {tips.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band sec tint">
        <div className="wrap">
          <h2>Opportunity board</h2>
          <p className="intro">
            Labs, shadowing contacts, volunteer programs and summer programs shared by students, clubs and mentors.
          </p>
          <div className="empty">
            <svg width="56" height="56" viewBox="0 0 48 48" aria-hidden="true">
              <rect x="8" y="6" width="32" height="38" rx="8" fill="#2563c9" />
              <rect x="17" y="2" width="14" height="9" rx="4" fill="#ffc93c" />
              <rect x="15" y="20" width="18" height="3.5" rx="1.7" fill="#fff" />
              <rect x="15" y="28" width="12" height="3.5" rx="1.7" fill="#ff6b4a" />
            </svg>
            <h3>Nothing posted yet</h3>
            <p>
              Know a lab that takes high schoolers, a hospital volunteer program or a doctor who&apos;s open to
              shadowing? Share it and help someone get started.
            </p>
            <a className="btn primary" href="#contact">
              Share an opportunity
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
