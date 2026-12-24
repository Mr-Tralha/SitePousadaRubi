"use client";

import { useEffect, useState } from "react";
import { WhatsApp } from "./icones";
import { apartamentos, linkWhatsApp, roupaDeCama, suites } from "@/lib/site";

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const maisDias = (data: string, dias: number) => {
  const [a, m, d] = data.split("-").map(Number);
  return iso(new Date(a, m - 1, d + dias));
};
const noitesEntre = (de: string, ate: string) => Math.round((Date.parse(ate) - Date.parse(de)) / 86_400_000);
const br = (data: string) => data.split("-").reverse().join("/");

export function Reserva() {
  const [hoje, setHoje] = useState("");
  const [entrada, setEntrada] = useState("");
  const [saida, setSaida] = useState("");
  const [adultos, setAdultos] = useState(2);
  const [criancas, setCriancas] = useState(0);
  const [acomodacao, setAcomodacao] = useState("Ainda não escolhi");
  const noites = entrada && saida ? noitesEntre(entrada, saida) : 0;
  const textoNoites = noites > 0 ? `${noites} ${noites === 1 ? "noite" : "noites"}` : "";
  const passaDoCasal = acomodacao.startsWith("Suíte") && adultos + criancas > 2;

  // A data de hoje vem do aparelho do hóspede, não do momento do build.
  useEffect(() => setHoje(iso(new Date())), []);

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const linhas = [
      "Olá, Helena! Vi o site da Pousada Rubi e gostaria de consultar uma reserva.",
      "",
      `Entrada: ${br(entrada)}`,
      `Saída: ${br(saida)} (${textoNoites})`,
      `Adultos: ${adultos}`,
      criancas > 0 ? `Crianças: ${criancas}` : "",
      `Acomodação: ${acomodacao}`,
      dados.get("roupa") ? "Quero incluir o kit de roupa de cama." : "",
    ];
    const texto = linhas.filter((l, i) => l || i === 1).join("\n");
    const link = linkWhatsApp(texto);
    const aba = window.open(link, "_blank");
    if (aba) aba.opener = null;
    else window.location.href = link; // navegadores internos, como o do Instagram, bloqueiam nova aba
  }

  return (
    <form onSubmit={enviar} className="grid grid-cols-2 gap-x-3 gap-y-4 lg:grid-cols-[1fr_1fr_.65fr_.65fr_1.4fr]">
      <Campo rotulo="Entrada" id="entrada">
        <input
          id="entrada" type="date" required className={`campo ${entrada ? "" : "data-vazia"}`} min={hoje || undefined} value={entrada}
          onChange={(e) => {
            const v = e.target.value;
            setEntrada(v);
            if (v && saida && saida <= v) setSaida(maisDias(v, 1));
          }}
        />
        {!entrada && <DataVazia />}
      </Campo>
      <Campo rotulo="Saída" id="saida" extra={textoNoites}>
        <input
          id="saida" type="date" required className={`campo ${saida ? "" : "data-vazia"}`} value={saida}
          min={entrada ? maisDias(entrada, 1) : hoje || undefined}
          onChange={(e) => setSaida(e.target.value)}
        />
        {!saida && <DataVazia />}
      </Campo>
      <Campo rotulo="Adultos" id="adultos">
        <Numeros id="adultos" de={1} ate={10} valor={adultos} mudar={setAdultos} />
      </Campo>
      <Campo rotulo="Crianças" id="criancas">
        <Numeros id="criancas" de={0} ate={8} valor={criancas} mudar={setCriancas} />
      </Campo>
      <Campo rotulo="Acomodação" id="acomodacao" className="col-span-2 lg:col-span-1">
        <select id="acomodacao" name="acomodacao" className="campo" value={acomodacao} onChange={(e) => setAcomodacao(e.target.value)}>
          <option>Ainda não escolhi</option>
          <optgroup label="Apartamentos">
            {apartamentos.map((a) => <option key={a.nome}>{a.nome}</option>)}
          </optgroup>
          <optgroup label="Suítes">
            {suites.map((s) => <option key={s.nome}>{s.nome}</option>)}
          </optgroup>
        </select>
      </Campo>
      <p role="status" className="col-span-2 font-medium text-rubi empty:hidden lg:col-span-5">
        {passaDoCasal && "As suítes acomodam um casal. Para mais pessoas, veja os apartamentos ou pergunte à Helena."}
      </p>
      <div className="col-span-2 flex flex-col gap-4 lg:col-span-5 lg:flex-row lg:items-center lg:justify-between">
        <label className="flex min-h-11 items-center gap-3">
          <input type="checkbox" name="roupa" className="size-5 shrink-0 accent-rubi" />
          <span>
            Incluir kit de roupa de cama{" "}
            <span className="block text-sm text-tinta-suave sm:inline">
              ({roupaDeCama.casal} casal, {roupaDeCama.solteiro} solteiro, por diária)
            </span>
          </span>
        </label>
        <button className="botao bg-rubi text-white hover:bg-rubi-escuro">
          <WhatsApp /> Consultar no WhatsApp
        </button>
      </div>
    </form>
  );
}

function DataVazia() {
  return <span aria-hidden className="pointer-events-none absolute bottom-3 left-3 text-tinta-suave">Escolher</span>;
}

function Campo({ rotulo, id, extra, className = "", children }: { rotulo: string; id: string; extra?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative min-w-0 ${className}`}>
      <div className="mb-1 flex justify-between text-sm">
        <label htmlFor={id} className="font-semibold">{rotulo}</label>
        {extra && <span role="status" className="text-tinta-suave">{extra}</span>}
      </div>
      {children}
    </div>
  );
}

function Numeros({ id, de, ate, valor, mudar }: { id: string; de: number; ate: number; valor: number; mudar: (n: number) => void }) {
  return (
    <select id={id} name={id} className="campo" value={valor} onChange={(e) => mudar(Number(e.target.value))}>
      {Array.from({ length: ate - de + 1 }, (_, i) => <option key={i}>{de + i}</option>)}
    </select>
  );
}
