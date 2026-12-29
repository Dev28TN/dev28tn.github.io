"use client";

import { useEffect } from "react";

/** Page-wide behaviour: scroll reveals, pointer glow and remembering the language. */
export function Effects({ lang }: { lang: string }) {
  useEffect(() => {
    document.cookie = `lang=${lang};path=/;max-age=31536000;samesite=lax`;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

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
    document.querySelectorAll("main section[id]").forEach((el) => spy.observe(el));

    // On phones the menu folds to its links while scrolling down (see .top.compact).
    const top = document.querySelector(".top");
    let last = scrollY;
    const fold = () => {
      if (Math.abs(scrollY - last) < 8) return;
      top?.classList.toggle("compact", scrollY > last && scrollY > 120);
      last = scrollY;
    };
    addEventListener("scroll", fold, { passive: true });

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const zone = (e.target as Element).closest?.<HTMLElement>("[data-glow]");
        if (!zone) return;
        const box = zone.getBoundingClientRect();
        zone.style.setProperty("--x", `${e.clientX - box.left}px`);
        zone.style.setProperty("--y", `${e.clientY - box.top}px`);
        // -1 to 1 from the middle, used to tilt the hero screen.
        zone.style.setProperty("--tx", String(((e.clientX - box.left) / box.width) * 2 - 1));
        zone.style.setProperty("--ty", String(((e.clientY - box.top) / box.height) * 2 - 1));
      });
    };
    const fine = matchMedia("(pointer: fine)").matches;
    if (fine) addEventListener("pointermove", move, { passive: true });

    return () => {
      io.disconnect();
      spy.disconnect();
      removeEventListener("scroll", fold);
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
    };
  }, [lang]);

  return null;
}
