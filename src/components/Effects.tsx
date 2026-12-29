"use client";

import { useEffect } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Page-wide motion: scroll scrubbing, stacked cards, reveals, counters, cursor and magnets. */
export function Effects({ lang }: { lang: string }) {
  useEffect(() => {
    document.cookie = `lang=${lang};path=/;max-age=31536000;samesite=lax`;
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const all = <T extends Element = HTMLElement>(q: string) => [...document.querySelectorAll<T>(q)];

    // Keep the sticky menu in step with the section on screen.
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const link = document.querySelector(`.top nav a[href="#${e.target.id}"]`);
          if (e.isIntersecting) link?.setAttribute("aria-current", "true");
          else link?.removeAttribute("aria-current");
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    all("main section[id]").forEach((el) => spy.observe(el));

    // Numbers count up in whichever digits the language uses.
    const count = (el: HTMLElement) => {
      const final = el.textContent ?? "";
      const digits = /[۰-۹]+|[0-9]+/.exec(final);
      if (!digits || still) return;
      const zero = digits[0].charCodeAt(0) >= 0x6f0 ? 0x6f0 : 48;
      const target = Number([...digits[0]].map((c) => c.charCodeAt(0) - zero).join(""));
      const start = performance.now();
      const step = (now: number) => {
        const k = 1 - (1 - clamp((now - start) / 1400)) ** 3;
        const value = [...String(Math.round(target * k))].map((c) => String.fromCharCode(zero + Number(c))).join("");
        el.textContent = final.replace(digits[0], value);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    all("[data-reveal]").forEach((el) => seen.observe(el));

    const top = document.querySelector(".top");
    const scrubbed = all("[data-scrub]");
    const cards = all(".card");
    let last = scrollY;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const h = innerHeight;
      root.style.setProperty("--page", String(clamp(scrollY / (root.scrollHeight - h))));
      // Read everything first, then write, to avoid repeated layout.
      const progress = scrubbed.map((el) => {
        const box = el.getBoundingClientRect();
        return el.dataset.scrub === "read"
          ? clamp((h * 0.85 - box.top) / (box.height + h * 0.35))
          : clamp((h - box.top) / (h + box.height));
      });
      const boxes = cards.map((c) => c.getBoundingClientRect());
      scrubbed.forEach((el, i) => el.style.setProperty("--p", progress[i].toFixed(4)));
      cards.forEach((card, i) => {
        const next = boxes[i + 1];
        const cover = next ? clamp((boxes[i].bottom - next.top) / boxes[i].height) : 0;
        card.style.setProperty("--cover", cover.toFixed(3));
      });
      // On phones the menu folds to its links while scrolling down (see .top.compact).
      if (Math.abs(scrollY - last) >= 8) {
        top?.classList.toggle("compact", scrollY > last && scrollY > 120);
        last = scrollY;
      }
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };
    // A card taller than the window must scroll to its end before it sticks.
    const fit = () => {
      cards.forEach((card, i) => card.style.setProperty("--top", `${Math.min(92 + i * 14, innerHeight - card.offsetHeight - 12)}px`));
      queue();
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", fit);
    document.fonts.ready.then(fit);
    fit();

    const cursor = document.querySelector<HTMLElement>(".cursor");
    let magnet: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const target = e.target as Element;
      if (cursor) {
        cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
        cursor.classList.add("on");
        cursor.classList.toggle("big", !!target.closest("a, button, .sphere, .hero h1"));
      }
      const zone = target.closest<HTMLElement>("[data-spot]");
      if (zone) {
        const box = zone.getBoundingClientRect();
        zone.style.setProperty("--x", `${e.clientX - box.left}px`);
        zone.style.setProperty("--y", `${e.clientY - box.top}px`);
        zone.style.setProperty("--tx", String(((e.clientX - box.left) / box.width) * 2 - 1));
        zone.style.setProperty("--ty", String(((e.clientY - box.top) / box.height) * 2 - 1));
      }
      const hit = target.closest<HTMLElement>("[data-magnet]");
      if (magnet && magnet !== hit) magnet.style.translate = "";
      magnet = hit;
      if (hit) {
        const box = hit.getBoundingClientRect();
        hit.style.translate = `${(e.clientX - box.left - box.width / 2) * 0.25}px ${(e.clientY - box.top - box.height / 2) * 0.35}px`;
      }
    };
    if (fine && !still) addEventListener("pointermove", move, { passive: true });

    return () => {
      spy.disconnect();
      seen.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", fit);
      removeEventListener("pointermove", move);
    };
  }, [lang]);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="cursor" aria-hidden="true" />
    </>
  );
}
