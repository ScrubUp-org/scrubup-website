import type { Metadata } from "next";
import { forumTopics } from "@/data/content";

export const metadata: Metadata = { title: "Discuss" };

// The forum itself comes with accounts and a database (next phase).
// Until then this page shows the topics and the guidelines.
export default function DiscussPage() {
  return (
    <div className="view">
      <section className="band ptitle">
        <div className="wrap">
          <span className="k">Discuss</span>
          <h1>Ask anything. Seriously.</h1>
          <p className="lead">
            Questions about classes, research, shadowing, volunteering or running a club. Somebody here has been there.
          </p>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap">
          <h2>Topics</h2>
          <div className="kit">
            {forumTopics.map(([key, label]) => (
              <span key={key} className="pill">
                {label}
              </span>
            ))}
          </div>
          <div className="empty">
            <h3>Discussions are opening soon</h3>
            <p>
              We&apos;re setting up member accounts so you can post questions and replies. Until then, send your
              question and we&apos;ll get it answered.
            </p>
            <a className="btn primary" href="#contact">
              Ask a question
            </a>
          </div>
        </div>
      </section>

      <section className="band sec tint">
        <div className="wrap">
          <h2>Community guidelines</h2>
          <ul className="rules intro">
            <li>Be kind. Everyone here is at a different stage, and every question is welcome.</li>
            <li>Keep personal info private: no phone numbers, addresses or school schedules.</li>
            <li>
              No personal medical advice. If you&apos;re worried about your health, talk to a doctor or a trusted adult.
            </li>
            <li>Moderators may remove posts that break these guidelines.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
