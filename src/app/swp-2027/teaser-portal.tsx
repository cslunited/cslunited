"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { Walker } from "./walker";

/**
 * Portal central: la persona principal. Cerrado (parpadea) hasta el reencuentro; luego, si hay teaser,
 * al pulsarlo el teaser se abre a pantalla completa y al terminar estalla un destello y se anuncia la apertura de la web.
 */
export function CenterPortal({ reunited, teaserId, launchLabel }: { reunited: boolean; teaserId: string | null; launchLabel: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [flash, setFlash] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    // Fin del teaser (API de iframe de YouTube, estado 0): destello.
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      try {
        const m = JSON.parse(e.data);
        const state = m.event === "onStateChange" ? m.info : m.info?.playerState;
        if (state === 0) dialog.current?.close();
      } catch {}
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const open = () => {
    setPlaying(true);
    dialog.current?.showModal();
  };
  const onClose = () => {
    setPlaying(false);
    setFlash(true);
    setSeen(true);
  };

  const canPlay = reunited && teaserId;

  return (
    <>
      <div className={`gate-door gate-center ${reunited ? "is-open" : "is-sealed"}`} style={{ "--x": 50, "--ground": "80%", "--h": 46, zIndex: 20 } as React.CSSProperties}>
        <div className="gate-light grid place-items-center">
          {canPlay ? (
            <button type="button" onClick={open} className="grid size-full cursor-pointer place-items-center" aria-label="Ver el teaser">
              <span className="grid size-16 place-items-center rounded-full bg-white/90 text-[#8f0a1f] shadow-[0_0_40px_rgb(255_255_255/0.8)]">
                <Play aria-hidden className="size-7 translate-x-0.5 fill-current" />
              </span>
            </button>
          ) : (
            reunited && <Walker large />
          )}
        </div>
      </div>

      <p className="absolute inset-x-0 top-[calc(80%+2svh)] z-30 px-5 text-center font-[family-name:var(--font-display)] text-[clamp(1.4rem,3.2vw,2.4rem)] font-black uppercase tracking-[0.2em] [text-shadow:0_2px_20px_rgb(0_0_0/0.6)]">
        {seen ? `La web abre el ${launchLabel}` : reunited ? (canPlay ? "Cruza el portal" : "El reencuentro") : "27.12"}
      </p>

      {canPlay && (
        <dialog
          ref={dialog}
          onClose={onClose}
          aria-label="Teaser Shuffle Warriors Perú 2027"
          className="video-dialog m-auto w-[min(92vw,calc(80svh*16/9),1200px)] overflow-visible bg-transparent p-0 backdrop:bg-black"
        >
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
            {playing && (
              <iframe
                ref={frame}
                src={`https://www.youtube-nocookie.com/embed/${teaserId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`}
                title="Teaser Shuffle Warriors Perú 2027"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                onLoad={(e) => e.currentTarget.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*")}
                className="absolute inset-0 size-full"
              />
            )}
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Cerrar teaser"
            className="absolute -top-12 right-0 grid size-10 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X aria-hidden className="size-5" />
          </button>
        </dialog>
      )}

      {flash && <div aria-hidden className="portal-flash" onAnimationEnd={() => setFlash(false)} />}
    </>
  );
}
