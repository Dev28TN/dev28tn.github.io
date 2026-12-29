"use client";

import { useEffect } from "react";

/** Page-wide behaviour: the menu follows the reader and the language is remembered. */
export function Effects({ lang }: { lang: string }) {
  useEffect(() => {
    document.cookie = `lang=${lang};path=/;max-age=31536000;samesite=lax`;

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

    return () => {
      spy.disconnect();
      removeEventListener("scroll", fold);
    };
  }, [lang]);

  return null;
}
