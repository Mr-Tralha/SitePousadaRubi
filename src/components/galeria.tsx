"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { fotos, type Categoria } from "@/lib/fotos";

const filtros = ["Todas", "Área externa", "Suítes", "Apartamentos", "Praia"] as const;
// 9 fotos, com a primeira ocupando 4 espaços, fecham a grade em 2, 3 ou 4 colunas.
const INICIAIS = 9;

export function Galeria() {
  const [filtro, setFiltro] = useState<"Todas" | Categoria>("Todas");
  const [todas, setTodas] = useState(false);
  const [atual, setAtual] = useState(0);
  const [aberta, setAberta] = useState(false);
  const dialogo = useRef<HTMLDialogElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);

  const lista = filtro === "Todas" ? fotos : fotos.filter((f) => f.categoria === filtro);
  const visiveis = todas ? lista : lista.slice(0, INICIAIS);
  const foto = lista[atual];
  const andar = (n: number) => setAtual((i) => (i + n + lista.length) % lista.length);

  return (
    <>
      <div className="sem-barra -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:px-0" role="group" aria-label="Filtrar fotos">
        {filtros.map((f) => (
          <button
            key={f}
            aria-pressed={f === filtro}
            onClick={() => { setFiltro(f); setTodas(false); setAtual(0); }}
            className="min-h-11 shrink-0 rounded-full border border-tinta/25 px-5 font-semibold aria-pressed:border-rubi aria-pressed:bg-rubi aria-pressed:text-white"
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {visiveis.map((f, i) => (
          <li key={f.src.src} className={`relative aspect-square overflow-hidden rounded-2xl ${i === 0 && lista.length > 2 ? "col-span-2 row-span-2" : ""}`}>
            <button
              onClick={() => { setAtual(i); setAberta(true); dialogo.current?.showModal(); }}
              className="group absolute inset-0 -outline-offset-3"
              aria-label={`Ampliar foto: ${f.alt}`}
            >
              <Image
                src={f.src} alt="" fill placeholder="blur"
                sizes={i === 0 ? "(min-width: 1024px) 540px, (min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {!todas && lista.length > INICIAIS && (
        <button onClick={() => setTodas(true)} className="botao mx-auto mt-4 flex border-2 border-rubi text-rubi hover:bg-rubi hover:text-white">
          Ver as {lista.length} fotos
        </button>
      )}

      <dialog
        ref={dialogo}
        aria-label="Foto ampliada"
        onClose={() => setAberta(false)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") andar(1); if (e.key === "ArrowLeft") andar(-1); }}
        onTouchStart={(e) => {
          // Com dois dedos ou com zoom, o gesto é de ampliar, não de trocar de foto.
          const um = e.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.05;
          toque.current = um ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
        }}
        onTouchEnd={(e) => {
          if (!toque.current) return;
          const x = e.changedTouches[0].clientX - toque.current.x;
          const y = e.changedTouches[0].clientY - toque.current.y;
          toque.current = null;
          if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) andar(x < 0 ? 1 : -1);
        }}
        className="h-dvh w-screen bg-black text-white"
      >
        {aberta && foto && (
          <div className="flex h-dvh flex-col pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
            <div className="flex items-center justify-between py-2 pl-5 pr-2">
              <span className="tabular-nums">{atual + 1} de {lista.length}</span>
              <button onClick={() => dialogo.current?.close()} aria-label="Fechar" className="grid size-12 place-items-center"><X /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image key={foto.src.src} src={foto.src} alt={foto.alt} fill sizes="100vw" placeholder="blur" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-2 px-2 py-3">
              <button onClick={() => andar(-1)} aria-label="Foto anterior" className="grid size-12 shrink-0 place-items-center"><ChevronLeft /></button>
              <p className="text-center" aria-live="polite">{foto.alt}</p>
              <button onClick={() => andar(1)} aria-label="Próxima foto" className="grid size-12 shrink-0 place-items-center"><ChevronRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
