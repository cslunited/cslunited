"use client";

import { useEffect, useRef } from "react";

/**
 * Rastro de fotos: al mover el ratón por la sección padre van apareciendo fotos
 * que se desvanecen detrás del cursor.
 */
export function ImageTrail({ images, gap = 90 }: { images: string[]; gap?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pool = [...layer.children] as HTMLImageElement[];
    let next = 0;
    let lx = 0;
    let ly = 0;
    let z = 1;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - lx, y - ly) < gap) return;
      const angle = Math.atan2(y - ly, x - lx);
      lx = x;
      ly = y;

      const img = pool[next++ % pool.length];
      img.style.zIndex = String(z++);
      img.getAnimations().forEach((a) => a.cancel());
      img.animate(
        [
          { opacity: 1, transform: `translate(${x}px, ${y}px) translate(-50%,-50%) scale(0.6) rotate(${angle * 8}deg)` },
          { opacity: 1, transform: `translate(${x}px, ${y}px) translate(-50%,-50%) scale(1) rotate(0deg)`, offset: 0.25 },
          { opacity: 0, transform: `translate(${x + Math.cos(angle) * 60}px, ${y + Math.sin(angle) * 60 + 40}px) translate(-50%,-50%) scale(0.85)` },
        ],
        { duration: 1100, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
      );
    };

    host.addEventListener("pointermove", onMove);
    return () => host.removeEventListener("pointermove", onMove);
  }, [gap]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
      {images.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element -- elementos del rastro, decorativos
        <img key={src} src={src} alt="" loading="lazy" className="absolute top-0 left-0 w-40 rounded-lg opacity-0 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)]" />
      ))}
    </div>
  );
}
