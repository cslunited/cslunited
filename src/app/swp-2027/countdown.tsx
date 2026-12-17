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
    if (!target) return;
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [target]);

  // Sin fecha confirmada no mostramos una cuenta atrás inventada.
  if (!target) {
    return (
      <p className="rounded-xl border border-white/25 bg-black/35 whitespace-nowrap px-6 py-4 font-[family-name:var(--font-display)] font-black text-lg tracking-widest sm:px-8 text-[#eecf8f] sm:text-3xl">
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
            className="flex w-18 flex-col items-center rounded-xl border border-white/20 bg-black/45 py-3 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] sm:w-28 sm:py-5"
          >
            <span className="font-[family-name:var(--font-display)] font-black text-2xl sm:text-5xl">
              {String(value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#eecf8f] sm:text-xs">
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
