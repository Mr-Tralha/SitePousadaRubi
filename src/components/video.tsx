"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

/** O vídeo só é baixado depois do toque, para poupar os dados do celular. */
export function Video({ src, capa, titulo }: { src: string; capa: StaticImageData; titulo: string }) {
  const [tocando, setTocando] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-black">
        {tocando ? (
          <video src={src} controls autoPlay playsInline aria-label={titulo} className="size-full" />
        ) : (
          <button onClick={() => setTocando(true)} aria-label={`Assistir ao vídeo: ${titulo}`} className="group absolute inset-0">
            <Image src={capa} alt="" fill placeholder="blur" sizes="(min-width: 768px) 550px, 100vw" className="object-cover" />
            <span className="absolute inset-0 m-auto grid size-16 place-items-center rounded-full bg-white text-rubi transition-transform group-hover:scale-110">
              <Play className="ml-1 size-7 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 font-display text-xl font-bold">{titulo}</figcaption>
    </figure>
  );
}
