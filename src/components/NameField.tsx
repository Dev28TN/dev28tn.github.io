"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; c: string };

/** Blue to white to gold across the name, with no hard edges. */
function blend(t: number) {
  const stops = [[143, 182, 255], [244, 246, 252], [240, 198, 116]];
  const at = Math.min(1, Math.max(0, t)) * (stops.length - 1);
  const i = Math.min(Math.floor(at), stops.length - 2);
  return `rgb(${stops[i].map((v, n) => Math.round(v + (stops[i + 1][n] - v) * (at - i))).join(",")})`;
}

/**
 * The hero name drawn as thousands of particles. The real heading stays in the
 * page (for readers, search and no-script); the canvas samples its glyphs, so
 * Persian and Arabic letters keep their joined shapes.
 */
export function NameField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const title = hero?.querySelector("h1");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !title || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let dots: Dot[] = [];
    let frame = 0;
    let width = 0;
    let alive = true;
    let visible = true;
    const pointer = { x: -999, y: -999 };
    // Phones have no hover, so an invisible pointer crosses the name every few seconds.
    const touch = matchMedia("(pointer: coarse)").matches;
    const name = { x: 0, y: 0, width: 0 };

    const tick = (time: number) => {
      frame = 0;
      let { x, y } = pointer;
      let reach = 90;
      if (touch && x === -999) {
        const k = (time % 4500) / 1600;
        if (k < 1) {
          x = name.x + name.width * (1.1 - 1.2 * k);
          y = name.y + Math.sin(k * Math.PI * 3) * 14;
          reach = 48;
        }
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let moving = false;
      const size = width < 700 ? 2.2 : 3;
      for (const d of dots) {
        const dx = d.x - x, dy = d.y - y;
        const near = dx * dx + dy * dy;
        if (near < reach * reach) {
          const push = (1 - near / (reach * reach)) * 5;
          const len = Math.sqrt(near) || 1;
          d.vx += (dx / len) * push;
          d.vy += (dy / len) * push;
        }
        d.vx = (d.vx + (d.tx - d.x) * 0.035) * 0.86;
        d.vy = (d.vy + (d.ty - d.y) * 0.035) * 0.86;
        d.x += d.vx;
        d.y += d.vy;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.04) moving = true;
        ctx.fillStyle = d.c;
        ctx.fillRect(d.x, d.y, size, size);
      }
      // Sleep once everything has settled; any touch wakes it again.
      if ((moving || touch) && visible) wake();
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };

    const build = async () => {
      const style = getComputedStyle(title);
      const font = `900 ${style.fontSize} ${style.fontFamily}`;
      await document.fonts.load(font, title.textContent ?? "");
      if (!alive) return;
      const box = hero.getBoundingClientRect();
      const at = title.getBoundingClientRect();
      width = box.width;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = box.width * ratio;
      canvas.height = box.height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const draft = document.createElement("canvas");
      draft.width = box.width;
      draft.height = box.height;
      const pen = draft.getContext("2d", { willReadFrequently: true })!;
      pen.font = font;
      pen.direction = style.direction as CanvasDirection;
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      pen.fillText(title.textContent ?? "", at.left - box.left + at.width / 2, at.top - box.top + at.height / 2);
      const { data } = pen.getImageData(0, 0, draft.width, draft.height);

      const step = box.width < 700 ? 3 : 4;
      name.x = at.left - box.left;
      name.y = at.top - box.top + at.height / 2;
      name.width = at.width;
      const next: Dot[] = [];
      for (let y = 0; y < draft.height; y += step) {
        for (let x = 0; x < draft.width; x += step) {
          if (data[(y * draft.width + x) * 4 + 3] < 140) continue;
          const t = (x - (at.left - box.left)) / at.width;
          const c = blend(t);
          const old = dots[next.length];
          next.push({ x: old?.x ?? Math.random() * box.width, y: old?.y ?? Math.random() * box.height, vx: 0, vy: 0, tx: x, ty: y, c });
        }
      }
      dots = next;
      title.classList.add("drawn");
      wake();
    };

    const move = (e: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      wake();
    };
    const leave = () => {
      pointer.x = pointer.y = -999;
      wake();
    };
    const burst = (e: PointerEvent) => {
      move(e);
      for (const d of dots) {
        const a = Math.atan2(d.y - pointer.y, d.x - pointer.x);
        const f = Math.random() * 22 + 4;
        d.vx += Math.cos(a) * f;
        d.vy += Math.sin(a) * f;
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    io.observe(hero);
    let timer: ReturnType<typeof setTimeout>;
    const resize = () => {
      // Phones change height when the address bar folds; only width matters.
      if (hero.getBoundingClientRect().width === width) return;
      clearTimeout(timer);
      timer = setTimeout(build, 200);
    };

    build();
    addEventListener("resize", resize);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerdown", burst);
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointercancel", leave);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      io.disconnect();
      title.classList.remove("drawn");
      removeEventListener("resize", resize);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerdown", burst);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
