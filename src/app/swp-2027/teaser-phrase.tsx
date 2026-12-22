"use client";

import { useEffect, useRef, useState } from "react";

// Letras, runas y símbolos tipo Wingdings (solo de presentación de texto, nada que el sistema pinte como emoji).
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>*ᚠᚢᚦᚨᚱᚲᚷᚹᚺᛃᛇᛉᛋᛏᛒᛖᛗᛚᛞᛟ◆◇◈◉◊○◐◑◒◓◬◭◮⌖⌗⌘⌬⍜⍟⏃⏄⏚⎈⎔⟁⟐⧖⧫⨀⨁⨂⨷⫷⫸∴∵⊕⊗⊘⋈⌁⌇⍎⍕⏁";
const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Cuántas letras de la frase final ya se ven: ninguna antes de `start`, todas desde `end`, parejas entre medio. */
export function revealedCount(len: number, now: number, start: number, end: number) {
  if (now < start) return 0;
  if (now >= end) return len;
  return Math.floor((len * (now - start)) / (end - start));
}

/**
 * Título del portal: la frase final, ilegible y glitcheándose sin parar (letras, runas y símbolos). Desde `start`
 * (00:00 del reencuentro) sus letras se van fijando parejas hasta `end` (el mediodía), cuando ya se lee entera.
 */
export function GlitchPhrase({ finalPhrase, start, end, className = "" }: { finalPhrase: string; start: string; end: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const s = Date.parse(start);
    const e = Date.parse(end);
    const tick = () => {
      const n = revealedCount(finalPhrase.length, Date.now(), s, e);
      // Las ya fijadas a veces también parpadean, para que siga glitcheado hasta el final.
      el.textContent = [...finalPhrase]
        .map((c, i) => (c === " " || (i < n && Math.random() > 0.04) ? c : reduced() ? "▒" : glyph()))
        .join("");
    };
    tick();
    const id = window.setInterval(tick, reduced() ? 60_000 : 70);
    return () => clearInterval(id);
  }, [finalPhrase, start, end]);

  return (
    <span ref={ref} aria-hidden className={`glitch ${className}`}>
      {[...finalPhrase].map((c) => (c === " " ? c : "▒")).join("")}
    </span>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Cuenta atrás hasta `to` (DD:HH:MM:SS). Antes de hidratar muestra `fallback`. */
export function ReunionCountdown({ to, fallback }: { to: string; fallback: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const target = Date.parse(to);
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);

  if (left === null) return <>{fallback}</>;
  const s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400);
  return (
    <span className="tabular-nums" aria-label={`Faltan ${d} días`}>
      {d > 0 && `${pad(d)}:`}
      {pad(Math.floor(s / 3600) % 24)}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}
    </span>
  );
}
