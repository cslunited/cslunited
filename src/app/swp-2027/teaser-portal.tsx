"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import { ReunionCountdown } from "./teaser-phrase";

/**
 * Portal central: la persona principal. Late hasta el reencuentro; desde entonces, al cruzarlo la cámara entra en el portal
 * con un destello blanco y aparece el teaser. Al cerrarlo, otro destello y se anuncia la apertura de la web.
 * `teaser`: código de un reel de Instagram (instagram.com/reel/<código>) o la ruta de un .mp4 propio (se reproduce solo).
 */
export function CenterPortal({ reunited, reunion, teaser, launchLabel }: { reunited: boolean; reunion: string; teaser: string | null; launchLabel: string }) {
  const portal = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [phase, setPhase] = useState<"idle" | "entering" | "watching">("idle");
  const [flash, setFlash] = useState(false);
  const [seen, setSeen] = useState(false);
  const canEnter = reunited && teaser;
  const isVideo = teaser?.endsWith(".mp4");

  const enter = () => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase("entering");
    portal.current?.closest(".scene")?.classList.add("is-entering");
    setTimeout(
      () => {
        setPhase("watching");
        dialog.current?.showModal();
      },
      reduced ? 0 : 1300,
    );
  };
  const onClose = () => {
    portal.current?.closest(".scene")?.classList.remove("is-entering");
    setPhase("idle");
    setFlash(true);
    setSeen(true);
  };

  return (
    <>
      {canEnter ? (
        <button
          ref={portal}
          type="button"
          onClick={enter}
          disabled={phase !== "idle"}
          aria-label="Cruzar el portal y ver el teaser"
          className="gate-center is-open is-enterable cursor-pointer"
        />
      ) : (
        <div className={`gate-center ${reunited ? "is-open" : "is-sealed"}`} />
      )}

      <p className="gate-center-label pointer-events-none font-[family-name:var(--font-display)] text-[clamp(1.4rem,3vw,2.4rem)] font-black uppercase tracking-[0.2em] [text-shadow:0_2px_20px_rgb(0_0_0/0.7)]">
        {seen ? `La web abre el ${launchLabel}` : reunited ? (canEnter ? "Cruza el portal" : "El reencuentro") : <ReunionCountdown to={reunion} fallback="27.12" />}
      </p>

      {phase === "entering" && <div aria-hidden className="enter-flash" />}

      {canEnter && (
        <dialog ref={dialog} onClose={onClose} aria-label="Teaser" className="teaser-dialog m-auto overflow-visible bg-transparent p-0">
          {phase === "watching" &&
            (isVideo ? (
              <video
                src={teaser}
                autoPlay
                controls
                playsInline
                onEnded={() => dialog.current?.close()}
                className="max-h-[88svh] w-[min(92vw,calc(88svh*9/16))] rounded-2xl bg-black"
              />
            ) : (
              <iframe
                src={`https://www.instagram.com/reel/${teaser}/embed/`}
                title="Teaser"
                allow="autoplay; encrypted-media; fullscreen"
                className="h-[min(88svh,780px)] w-[min(92vw,440px)] rounded-2xl bg-white"
              />
            ))}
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
