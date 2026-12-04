"use client";

import Link from "next/link";
import { useState } from "react";
import { storyStages } from "@/data/content";

// Hear page: stories filtered by stage. Only the founder's story exists so far.
export function Stories() {
  const [cur, setCur] = useState("hs");
  const label = storyStages.find((s) => s[0] === cur)![1];
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter stories by stage">
        {storyStages.map(([k, l]) => (
          <button key={k} type="button" aria-pressed={k === cur} onClick={() => setCur(k)}>
            {l}
          </button>
        ))}
      </div>
      {cur === "hs" ? (
        <div className="story">
          <div className="who">
            <div className="av">
              <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="14" r="8" fill="#dbe7ff" />
                <path d="M5 38c2-9 8-13 15-13s13 4 15 13z" fill="#dbe7ff" />
              </svg>
            </div>
            <span className="pill">High school · Founder</span>
            <h3>How I explored medicine in high school</h3>
          </div>
          <div className="prose">
            <p>
              I took biology and chemistry, joined a medical research project, shadowed doctors, volunteered at a hospital and
              started my school&apos;s Med Club. Nobody handed me a map, so I made one, and then started ScrubUp to share it.
            </p>
            <p style={{ marginTop: 16 }}>
              <Link className="btn line" href="/about">
                Read my full story
              </Link>
            </p>
          </div>
        </div>
      ) : (
        <div className="empty">
          <h3>No {label.toLowerCase()} stories yet</h3>
          <p>Be the first! Share what your path has been like and what you wish you&apos;d known earlier.</p>
          <a className="btn primary" href="#contact">
            Share your story
          </a>
        </div>
      )}
    </>
  );
}
