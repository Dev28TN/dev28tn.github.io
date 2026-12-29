"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";
import { Mock } from "./Mock";

/** Wide screens: one sticky screen rebuilds per project. Phones: each project is a card with its own screen. */
export function Work({ items, mock }: { items: Dict["work"]["items"]; mock: Dict["mock"] }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    list.current?.querySelectorAll("li[data-index]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="work-grid">
      <ol ref={list} className="work-list">
        {items.map((p, i) => (
          <li key={p.name} data-index={i} className={i === active ? "is-active" : ""}>
            <p className="work-org">{p.org}</p>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <ul className="tags">
              {p.tags.map((tag) => <li key={tag}><bdi>{tag}</bdi></li>)}
            </ul>
            <div className="screen inline" data-reveal="build"><Mock index={i} t={mock} /></div>
          </li>
        ))}
      </ol>
      <div className="work-stage">
        <div className="screen"><Mock key={active} index={active} t={mock} /></div>
      </div>
    </div>
  );
}
