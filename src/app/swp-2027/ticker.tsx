"use client";

import { useEffect, useRef } from "react";
import { Zap } from "lucide-react";

/** Cinta crema: avanza sola y se acelera e inclina con la velocidad del scroll. */
export function Ticker() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0;
    let boost = 0;
    let lastY = scrollY;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const v = scrollY - lastY; // px por frame
      lastY = scrollY;
      boost += (v * 0.6 - boost) * 0.12; // suavizado
      x -= (0.06 + Math.abs(boost) * 0.02) * dt * Math.sign(boost || 1);
      const half = track.scrollWidth / 2;
      x = ((x % half) - half) % half; // bucle infinito sobre la mitad duplicada
      const skew = Math.max(-12, Math.min(12, -boost * 0.6));
      track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
      frame = requestAnimationFrame(tick);
    };

    // Solo anima mientras se ve.
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) {
        last = performance.now();
        lastY = scrollY;
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(track);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const items = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div className="overflow-hidden bg-[#eecf8f] py-2.5 text-[#3b0a12]" aria-hidden>
      <div ref={ref} className="flex w-max gap-6 text-sm font-extrabold whitespace-nowrap will-change-transform">
        {items.map((i) => (
          <span key={i} className="flex items-center gap-6">
            #CSL UNITED <Zap className="size-4 fill-current" />
          </span>
        ))}
      </div>
    </div>
  );
}
