"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";
import { Mock, mockKinds } from "./Mock";

type Props = { studio: Dict["studio"]; mock: Dict["mock"]; prompts: string[] };

/** The hero demo: a brief is typed, then the matching screen assembles. */
export function Studio({ studio, mock, prompts }: Props) {
  const [scene, setScene] = useState(0);
  const [typed, setTyped] = useState(0);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const prompt = prompts[scene];
  const done = typed >= prompt.length;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still && done) return;
    const id = setTimeout(
      () => {
        if (still) setTyped(prompt.length);
        else if (!done) setTyped((n) => n + 1);
        else {
          setScene((s) => (s + 1) % prompts.length);
          setTyped(0);
        }
      },
      done ? 3600 : 34,
    );
    return () => clearTimeout(id);
  }, [typed, done, visible, prompt, prompts.length]);

  return (
    <div className="studio" ref={root} role="group" aria-label={studio.label}>
      <div className="studio-prompt">
        <span className="spark" />
        <p>
          {prompt.slice(0, typed)}
          {!done && <span className="caret" />}
        </p>
        <small className={done ? "ok" : ""}>{done ? studio.ready : studio.build}</small>
      </div>
      <div className="studio-canvas">
        {done ? <Mock key={scene} index={scene} t={mock} /> : <div className="ghost"><i /><i /><i /><i /></div>}
      </div>
      <div className="studio-tabs">
        {mockKinds.map((k, i) => (
          <button
            key={k}
            type="button"
            aria-label={mock[k].title}
            aria-pressed={i === scene}
            onClick={() => {
              setScene(i);
              setTyped(prompts[i].length);
            }}
          />
        ))}
      </div>
      <p className="studio-note">{studio.note}</p>
    </div>
  );
}
