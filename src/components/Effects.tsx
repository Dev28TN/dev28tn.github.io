"use client";

import { useEffect } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Page-wide motion: scroll scrubbing, stacked cards, reveals, counters and magnets. */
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
    // Each value glides towards where the scroll says it should be.
    const glide = still ? 1 : 0.09;
    const shown = new Map<HTMLElement, number>();
    const ease = (el: HTMLElement, name: string, target: number) => {
      const now = shown.get(el) ?? target;
      const next = Math.abs(target - now) < 0.001 ? target : now + (target - now) * glide;
      if (shown.get(el) === next) return false;
      shown.set(el, next);
      el.style.setProperty(name, next.toFixed(4));
      return next !== target;
    };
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
      let gliding = false;
      scrubbed.forEach((el, i) => {
        gliding = ease(el, "--p", progress[i]) || gliding;
      });
      // Cards follow the finger exactly (no glide), and are only touched when they change.
      cards.forEach((card, i) => {
        const next = boxes[i + 1];
        const cover = (next ? clamp((boxes[i].bottom - next.top) / boxes[i].height) : 0).toFixed(3);
        if (card.dataset.cover === cover) return;
        card.dataset.cover = cover;
        card.style.setProperty("--cover", cover);
      });
      // On phones the menu folds to its links while scrolling down (see .top.compact).
      if (Math.abs(scrollY - last) >= 8) {
        top?.classList.toggle("compact", scrollY > last && scrollY > 120);
        last = scrollY;
      }
      if (gliding) queue();
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };
    // Cards are sticky, so invisible markers give the scroll a place to settle on each.
    const deck = document.querySelector(".deck");
    const marks = cards.map(() => {
      const mark = document.createElement("li");
      mark.className = "snap";
      mark.setAttribute("aria-hidden", "true");
      deck?.append(mark);
      return mark;
    });
    // A card taller than the window must scroll to its end before it sticks.
    const fit = () => {
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const gap = deck ? parseFloat(getComputedStyle(deck).rowGap) || 0 : 0;
      let offset = 0;
      cards.forEach((card, i) => {
        const stick = Math.min(88 + i * 6, innerHeight - card.offsetHeight - 12);
        card.style.setProperty("--top", `${stick}px`);
        marks[i].style.top = `${offset}px`;
        marks[i].style.scrollMarginTop = `${stick - padding}px`;
        offset += card.offsetHeight + gap;
      });
      queue();
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", fit);
    document.fonts.ready.then(fit);
    fit();

    let magnet: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const target = e.target as Element;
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
      marks.forEach((m) => m.remove());
      removeEventListener("scroll", queue);
      removeEventListener("resize", fit);
      removeEventListener("pointermove", move);
    };
  }, [lang]);

  return (
    <>
      <div className="progress" aria-hidden="true" />
    </>
  );
}
