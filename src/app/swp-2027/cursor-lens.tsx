"use client";

import { useEffect, useRef } from "react";

const DOT = 12;

/**
 * Punto que sigue al ratón e invierte lo que tiene debajo (backdrop-filter: invert).
 * Sobre un elemento con [data-lens] crece a su tamaño: como las fotos están invertidas,
 * el cuadro muestra sus colores reales.
 */
export function CursorLens() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: -100, y: -100 };
    const pos = { ...target };
    let frame = 0;

    const loop = () => {
      // Seguimiento suave (~0.2 s), como en la referencia.
      const k = still ? 1 : 0.22;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      el.style.opacity = "1";
      const hit = (e.target as Element | null)?.closest?.("[data-lens]");
      const r = hit?.getBoundingClientRect();
      el.style.width = `${r ? r.width : DOT}px`;
      el.style.height = `${r ? r.height : DOT}px`;
      el.style.borderRadius = r ? getComputedStyle(hit!).borderRadius : `${DOT / 2}px`;
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const onLeave = () => (el.style.opacity = "0");

    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-lens" />;
}
