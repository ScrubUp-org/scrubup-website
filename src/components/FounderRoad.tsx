"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Avatar } from "./Avatar";
import { Modal } from "./Modal";
import { founderRoad } from "@/data/content";

const founderLook = { bg: "#4a86e8", sc: "#20a39e", sk: "#f2c7a5", hair: "short", hc: "#1b1410", steth: true } as const;

// The winding road on the About page. Each stop opens its story.
export function FounderRoad() {
  const roadRef = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<{ done: string; ahead: string }>({ done: "", ahead: "" });
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const close = useCallback(() => setOpenIdx(null), []);

  // Draw the road through the centre of each marker.
  useEffect(() => {
    const road = roadRef.current;
    if (!road) return;
    const draw = () => {
      const R = road.getBoundingClientRect();
      const pts = [...road.querySelectorAll(".mk")].map((m) => {
        const r = m.getBoundingClientRect();
        return [r.left - R.left + r.width / 2, r.top - R.top + r.height / 2] as const;
      });
      if (pts.length < 2) return;
      const now = founderRoad.findIndex((s) => s.kind === "now");
      const seg = (i: number) => {
        const [a, b] = pts[i - 1];
        const [c, e] = pts[i];
        const k = (e - b) * 0.6;
        return ` C${a} ${b + k} ${c} ${e - k} ${c} ${e}`;
      };
      let done = `M${pts[0][0]} ${pts[0][1]}`;
      let ahead = `M${pts[now][0]} ${pts[now][1]}`;
      for (let i = 1; i < pts.length; i++) {
        if (i <= now) done += seg(i);
        else ahead += seg(i);
      }
      setPaths({ done, ahead });
    };
    const ro = new ResizeObserver(draw);
    ro.observe(road);
    return () => ro.disconnect();
  }, []);

  const stop = openIdx === null ? null : founderRoad[openIdx];
  const label = (i: number) => {
    const k = founderRoad[i].kind;
    return k === "goal" ? "The destination" : k === "now" ? "Where I am now" : k === "next" ? "Coming up" : `Step ${i + 1}`;
  };

  return (
    <>
      <div className="road" ref={roadRef}>
        <svg className="rsvg" aria-hidden="true">
          <path className="rd fut" d={paths.ahead} />
          <path className="ln fut" d={paths.ahead} />
          <path className="rd" d={paths.done} />
          <path className="ln" d={paths.done} />
        </svg>
        {founderRoad.map((s, i) => (
          <div
            key={s.title}
            role="button"
            tabIndex={0}
            className={`stop ${i % 2 ? "r" : "l"} ${s.kind}`}
            onClick={() => setOpenIdx(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpenIdx(i);
              }
            }}
          >
            {s.kind === "now" ? (
              <span className="mk me">
                <Avatar look={founderLook} size={72} />
              </span>
            ) : s.kind === "goal" ? (
              <span className="mk end">
                <svg viewBox="0 0 40 40" width="40" height="40">
                  <path d="M12 36V6" stroke="#14213d" strokeWidth="3" strokeLinecap="round" />
                  <path d="M13 6h18l-5 6 5 6H13z" fill="#ff6b4a" />
                </svg>
              </span>
            ) : (
              <span className="mk">{i + 1}</span>
            )}
            <div className="st">
              {s.kind === "now" && <em className="here">I&apos;m here!</em>}
              <b>{s.title}</b>
              <span>{s.summary}</span>
              {(s.kind === "past" || s.kind === "now") && <span className="more">Read the story →</span>}
            </div>
          </div>
        ))}
      </div>

      {stop && openIdx !== null && (
        <Modal label={stop.title} className="pbox blog" onClose={close}>
          <p className="bk">{label(openIdx)}</p>
          <h3>{stop.title}</h3>
          <div className="bb">
            {stop.story?.length ? (
              stop.story.map((p, j) => (
                <p key={j} className={j ? undefined : "lead2"}>
                  {p}
                </p>
              ))
            ) : (
              <>
                <p className="lead2">{stop.summary}</p>
                <div className="note2">
                  {stop.kind === "next" || stop.kind === "goal"
                    ? "This chapter hasn't happened yet. Check back as the road goes on!"
                    : "The full story is coming soon."}
                </div>
              </>
            )}
          </div>
          <div className="bnav">
            {openIdx > 0 ? (
              <button type="button" onClick={() => setOpenIdx(openIdx - 1)}>
                ← {founderRoad[openIdx - 1].title}
              </button>
            ) : (
              <span />
            )}
            {openIdx < founderRoad.length - 1 && (
              <button type="button" onClick={() => setOpenIdx(openIdx + 1)}>
                {founderRoad[openIdx + 1].title} →
              </button>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
