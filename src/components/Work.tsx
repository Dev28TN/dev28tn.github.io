"use client";

import { useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";
import { Shot, shotKinds } from "./Shot";

/** One case study per project; any screen can be opened at full size. */
export function Work({ work }: { work: Dict["work"] }) {
  const [open, setOpen] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <ol className="cases">
        {work.items.map((p, i) => (
          <li key={p.name} className={`case case-${shotKinds[i]}`}>
            <button
              type="button"
              className="case-shot"
              aria-label={`${work.enlarge}: ${p.name}`}
              onClick={() => {
                setOpen(i);
                dialog.current?.showModal();
              }}
            >
              <Shot index={i} />
              <span>{work.enlarge}</span>
            </button>
            <div className="case-text">
              <h3>{p.name}</h3>
              <p className="org">{p.org}</p>
              <p>{p.desc}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="stack"><bdi>{p.stack}</bdi></p>
            </div>
          </li>
        ))}
      </ol>
      <dialog ref={dialog} className="viewer" aria-label={work.items[open].name} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <header>
          <b>{work.items[open].name}</b>
          <button type="button" onClick={() => dialog.current?.close()}>{work.close}</button>
        </header>
        <div className="viewer-scroll"><Shot index={open} /></div>
        <p>{work.note}</p>
      </dialog>
    </>
  );
}
