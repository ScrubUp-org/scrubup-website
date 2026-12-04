"use client";

import { useState } from "react";
import { units } from "@/data/content";

// Med club curriculum: unit buttons plus the chosen unit's four meetings.
export function Curriculum() {
  const [u, setU] = useState(0);
  const [title, goal, meetings] = units[u];
  return (
    <>
      <div className="units" role="group" aria-label="Choose a unit">
        {units.map((x, i) => (
          <button key={x[0]} type="button" aria-pressed={i === u} onClick={() => setU(i)}>
            Unit {i + 1}: {x[0]}
          </button>
        ))}
      </div>
      <div className="unit">
        <div>
          <p className="n">
            Unit {u + 1} of {units.length} · {meetings.length} meetings
          </p>
          <h3>{title}</h3>
          <p className="goal">{goal}</p>
        </div>
        <ol className="mtg">
          {meetings.map(([name, text], i) => (
            <li key={name}>
              <span className="num">{i + 1}</span>
              <div>
                <b>{name}</b>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
