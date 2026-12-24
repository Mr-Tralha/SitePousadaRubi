"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function Copiar({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setOk(true);
          setTimeout(() => setOk(false), 2000);
        } catch { /* sem permissão: o endereço continua visível para copiar à mão */ }
      }}
      className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
    >
      {ok ? <Check className="size-5" /> : <Copy className="size-5" />}
      <span aria-live="polite">{ok ? "Endereço copiado" : "Copiar endereço"}</span>
    </button>
  );
}
