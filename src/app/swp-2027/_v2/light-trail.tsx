"use client";

import { useEffect, useRef } from "react";

/**
 * Trazo de luz: el cursor deja una estela blanca con brillo rojo, como la luz del portal,
 * y suelta chispas que suben y se apagan como las flamas de sus bordes.
 */
export function LightTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const LIFE = 450; // ms que dura cada punto de la estela
    const pts: { x: number; y: number; t: number }[] = [];
    const sparks: { x: number; y: number; vx: number; vy: number; t: number; life: number }[] = [];
    let frame = 0;
    const dpr = Math.min(devicePixelRatio, 2);

    const resize = () => {
      canvas.width = host.clientWidth * dpr;
      canvas.height = host.clientHeight * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < pts.length; i++) {
        const a = 1 - (now - pts[i].t) / LIFE;
        ctx.beginPath();
        ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
        ctx.lineTo(pts[i].x, pts[i].y);
        ctx.shadowColor = `rgba(253, 3, 49, ${a})`;
        ctx.shadowBlur = 18;
        ctx.strokeStyle = `rgba(255, 220, 230, ${a * 0.9})`;
        ctx.lineWidth = 1 + a * 5;
        ctx.stroke();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const age = (now - s.t) / s.life;
        if (age >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vy -= 0.03; // suben, como flamas
        ctx.shadowColor = "rgba(255, 190, 210, 0.9)";
        ctx.shadowBlur = 10;
        ctx.fillStyle = `rgba(255, 255, 255, ${1 - age})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.6 * (1 - age) + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = pts.length || sparks.length ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const now = performance.now();
      pts.push({ x, y, t: now });
      if (Math.random() < 0.45) sparks.push({ x, y, vx: (Math.random() - 0.5) * 1.2, vy: -Math.random() * 0.8, t: now, life: 500 + Math.random() * 500 });
      if (!frame) frame = requestAnimationFrame(draw);
    };

    host.addEventListener("pointermove", onMove);
    return () => {
      host.removeEventListener("pointermove", onMove);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
