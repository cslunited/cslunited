"use client";

import { useEffect, useRef } from "react";

/**
 * Rastro de portales: al mover el ratón por la portada se abren portales pequeños con fotos de la comunidad;
 * cada uno nace como una rendija de luz, se abre, y vuelve a cerrarse en rendija mientras cae y se apaga.
 */
export function PortalTrail({ images, gap = 110 }: { images: string[]; gap?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pool = [...layer.children] as HTMLElement[];
    let next = 0;
    let lx = -999;
    let ly = -999;
    let z = 1;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - lx, y - ly) < gap) return;
      lx = x;
      ly = y;
      const el = pool[next++ % pool.length];
      el.style.zIndex = String(z++);
      el.getAnimations().forEach((a) => a.cancel());
      const at = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      el.animate(
        [
          { opacity: 0, transform: `${at} scale(0.04, 0.9)` },
          { opacity: 1, transform: `${at} scale(0.04, 1)`, offset: 0.12 },
          { opacity: 1, transform: `${at} scale(1, 1)`, offset: 0.35 },
          { opacity: 1, transform: `${at} scale(1, 1)`, offset: 0.7 },
          { opacity: 0, transform: `translate(${x}px, ${y + 30}px) translate(-50%, -50%) scale(0.04, 1)` },
        ],
        { duration: 1500, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
      );
    };

    host.addEventListener("pointermove", onMove);
    return () => host.removeEventListener("pointermove", onMove);
  }, [gap]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {images.map((src) => (
        <span key={src} className="trail-portal">
          {/* eslint-disable-next-line @next/next/no-img-element -- elementos del rastro, decorativos */}
          <img src={src} alt="" loading="lazy" className="size-full object-cover" />
        </span>
      ))}
    </div>
  );
}
