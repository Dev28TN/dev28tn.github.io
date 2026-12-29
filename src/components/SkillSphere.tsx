"use client";

import { useEffect, useRef } from "react";

/** Skills on a slowly turning globe that can be spun by dragging. */
export function SkillSphere({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ball = ref.current;
    if (!ball) return;
    const tags = [...ball.children] as HTMLElement[];
    // Fibonacci lattice: an even spread of points over a sphere.
    const points = tags.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / tags.length;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ry = 0, rx = -0.25, vy = 0.003, vx = 0, frame = 0, drag: { x: number; y: number } | null = null;

    const draw = () => {
      const radius = ball.clientWidth * 0.4;
      const [sy, cy, sx, cx] = [Math.sin(ry), Math.cos(ry), Math.sin(rx), Math.cos(rx)];
      tags.forEach((el, i) => {
        const [x, y, z] = points[i];
        const x1 = x * cy + z * sy;
        const z1 = z * cy - x * sy;
        const y1 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2;
        el.style.transform = `translate(-50%, -50%) translate(${x1 * radius}px, ${y1 * radius}px) scale(${0.55 + depth * 0.6})`;
        el.style.opacity = String(0.2 + depth * 0.8);
        el.style.zIndex = String(Math.round(depth * 100));
      });
    };
    const spin = () => {
      if (!drag) {
        ry += vy;
        rx += vx;
        vy += (0.003 - vy) * 0.02;
        vx *= 0.95;
      }
      draw();
      frame = requestAnimationFrame(spin);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) frame = requestAnimationFrame(spin);
    });
    io.observe(ball);
    draw();

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      ball.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      vy = (e.clientX - drag.x) * 0.006;
      vx = (drag.y - e.clientY) * 0.006;
      ry += vy;
      rx += vx;
      drag = { x: e.clientX, y: e.clientY };
      if (still) draw();
    };
    const up = () => {
      drag = null;
    };
    ball.addEventListener("pointerdown", down);
    ball.addEventListener("pointermove", move);
    ball.addEventListener("pointerup", up);
    ball.addEventListener("pointercancel", up);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      ball.removeEventListener("pointerdown", down);
      ball.removeEventListener("pointermove", move);
      ball.removeEventListener("pointerup", up);
      ball.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={ref} className="sphere" dir="ltr" aria-hidden="true">
      {items.map((s) => <span key={s}>{s}</span>)}
    </div>
  );
}
