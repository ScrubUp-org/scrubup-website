"use client";

import { useCallback, useState } from "react";
import { Avatar } from "./Avatar";
import { Modal } from "./Modal";
import { board, type BoardMember } from "@/data/content";

// Scrolling row of board members; click one to open their profile.
export function Board() {
  const [open, setOpen] = useState<BoardMember | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const where = (m: BoardMember) => (m.school ? `${m.school}${m.state ? " · " + m.state : ""}` : "");

  // The row is the list four times over, so the marquee loops without a gap.
  // Only the first copy is reachable by keyboard and screen readers.
  const cards = [0, 1, 2, 3].flatMap((copy) =>
    board.map((m, i) => (
      <button
        key={`${copy}-${i}`}
        type="button"
        className="bm"
        aria-hidden={copy > 0 ? true : undefined}
        tabIndex={copy > 0 ? -1 : undefined}
        aria-label={copy === 0 ? `View ${m.name}'s profile` : undefined}
        onClick={() => setOpen(m)}
      >
        <div className="ring">
          <Avatar look={m.look} />
        </div>
        <h3>{m.name}</h3>
        {m.school && <span className="role">{where(m)}</span>}
      </button>
    )),
  );

  const rows = open
    ? ([["About me", open.bio], ["Interests", open.interests], ["Favorite part of ScrubUp", open.fav]] as const).filter((r) => r[1])
    : [];

  return (
    <>
      <div className="btrack" aria-label="Board members">
        <div
          className={`brow${open ? " hold" : ""}`}
          style={{ "--dur": `${(board.length * 278 * 2) / 40}s` } as React.CSSProperties}
        >
          {cards}
        </div>
      </div>
      {open && (
        <Modal label={`${open.name}'s profile`} onClose={close}>
          <div className="ring">
            <Avatar look={open.look} size={140} />
          </div>
          <h3>{open.name}</h3>
          <span className="role">{where(open)}</span>
          {rows.length ? (
            <div className="pf">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <b>{k}</b>
                  <p>{v}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="soon">Full profile coming soon.</p>
          )}
        </Modal>
      )}
    </>
  );
}
