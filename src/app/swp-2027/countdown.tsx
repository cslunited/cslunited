"use client";

import { useEffect, useState } from "react";

const UNITS = [
  ["Días", 86400000],
  ["Horas", 3600000],
  ["Minutos", 60000],
  ["Segundos", 1000],
] as const;

export function Countdown({ target }: { target: string | null }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  // Sin fecha confirmada no mostramos una cuenta atrás inventada.
  if (!target) {
    return (
      <p className="rounded-xl border border-violet-400/40 bg-black/40 px-8 py-4 font-[family-name:var(--font-display)] text-2xl tracking-widest text-lime-300 sm:text-3xl">
        FECHA POR ANUNCIAR
      </p>
    );
  }

  const left = now === null ? 0 : Math.max(0, new Date(target).getTime() - now);
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Cuenta atrás para la SWP 2027">
      {UNITS.map(([label, ms], i) => {
        const value = Math.floor((i === 0 ? left : left % UNITS[i - 1][1]) / ms);
        return (
          <div
            key={label}
            className="flex w-18 flex-col items-center rounded-xl border border-violet-400/50 bg-black/60 py-3 shadow-[0_0_24px_rgba(139,92,246,0.35)] sm:w-28 sm:py-5"
          >
            <span className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl">
              {String(value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-lime-300 sm:text-xs">
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
