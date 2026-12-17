"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
const thumb = (id: string, hi = false) => `https://i.ytimg.com/vi/${id}/${hi ? "maxresdefault" : "hqdefault"}.jpg`;

function Player({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      src={embed(id)}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      className="absolute inset-0 size-full"
    />
  );
}

/**
 * Miniatura con play: el reproductor de YouTube solo se carga al pulsar.
 * `external`: para vídeos que YouTube no deja incrustar (p. ej. por derechos de la música), abre YouTube.
 */
export function YouTubeFacade({
  id,
  title,
  large = false,
  external = false,
  className = "",
}: {
  id: string;
  title: string;
  large?: boolean;
  external?: boolean;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const Tag = external ? "a" : "button";
  const action = external
    ? { href: `https://www.youtube.com/watch?v=${id}`, target: "_blank", rel: "noopener noreferrer" }
    : { type: "button" as const, onClick: () => setPlaying(true) };
  return (
    <div className={`group relative aspect-video overflow-hidden rounded-2xl bg-black ${className}`}>
      {playing ? (
        <Player id={id} title={title} />
      ) : (
        <Tag {...action} className="absolute inset-0 block size-full cursor-pointer text-left">
          {/* eslint-disable-next-line @next/next/no-img-element -- miniatura remota de YouTube */}
          <img
            src={thumb(id, large)}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(20_3_6/0.9))]" />
          <span
            aria-hidden
            className={`absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#fd0331] text-white shadow-[0_10px_30px_-8px_rgb(253_3_49/0.9)] transition-transform duration-300 group-hover:scale-110 ${large ? "size-20" : "size-12"}`}
          >
            <Play className={`fill-current ${large ? "size-8" : "size-5"} translate-x-0.5`} />
          </span>
          <span className={`absolute inset-x-0 bottom-0 p-4 font-semibold ${large ? "text-lg sm:text-2xl" : "text-sm"}`}>
            <span className="sr-only">{external ? "Ver en YouTube: " : "Reproducir: "}</span>
            {title}
            {external && (
              <span className="mt-1 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#eecf8f]">
                Ver en YouTube <ArrowUpRight aria-hidden className="size-3.5" />
              </span>
            )}
          </span>
        </Tag>
      )}
    </div>
  );
}
