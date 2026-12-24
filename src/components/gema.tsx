import type { Pedra } from "@/lib/site";

type Ponto = [number, number];
type Corte = { cor: string; contorno: Ponto[]; mesa: number };

const regular = (lados: number, giro = 0, rx = 44, ry = 44): Ponto[] =>
  Array.from({ length: lados }, (_, i) => {
    const a = ((i / lados) * 360 + giro) * (Math.PI / 180);
    return [50 + rx * Math.cos(a), 50 + ry * Math.sin(a)];
  });

const lapidadas: Record<"rubi" | "esmeralda" | "ametista" | "safira", Corte> = {
  rubi: { cor: "#d3152f", contorno: [[24, 14], [76, 14], [96, 38], [50, 92], [4, 38]], mesa: 0.5 },
  esmeralda: { cor: "#0d9a62", contorno: [[30, 6], [70, 6], [84, 20], [84, 80], [70, 94], [30, 94], [16, 80], [16, 20]], mesa: 0.6 },
  ametista: { cor: "#8b4fd0", contorno: regular(6, 30, 46, 46), mesa: 0.52 },
  safira: { cor: "#1d59d1", contorno: regular(10, 18, 46, 38), mesa: 0.56 },
};

const polidas: Record<"opala" | "jade" | "perola", { cores: [string, string, string, string]; rx: number; ry: number }> = {
  opala: { cores: ["#ffffff", "#bdeef0", "#f7c3d8", "#8fb4e8"], rx: 36, ry: 45 },
  jade: { cores: ["#e2f8d4", "#8fcf9b", "#4ba273", "#2a7752"], rx: 44, ry: 35 },
  perola: { cores: ["#ffffff", "#fbf1ea", "#e6d3cb", "#b39a97"], rx: 40, ry: 40 },
};

const pts = (p: Ponto[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** Pedras desenhadas em SVG, com a luz vindo do alto, à esquerda. */
export function Gema({ pedra, className }: { pedra: Pedra | "rubi"; className?: string }) {
  if (pedra === "opala" || pedra === "jade" || pedra === "perola") {
    const { cores, rx, ry } = polidas[pedra];
    const id = `gema-${pedra}`;
    return (
      <svg viewBox="0 0 100 100" aria-hidden className={className}>
        <defs>
          <radialGradient id={id} cx="34%" cy="28%" r="80%">
            {cores.map((c, i) => <stop key={c} offset={[0, 0.35, 0.68, 1][i]} stopColor={c} />)}
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="50" rx={rx} ry={ry} fill={`url(#${id})`} />
        <ellipse cx={50 - rx * 0.36} cy={50 - ry * 0.45} rx={rx * 0.26} ry={ry * 0.15} fill="#fff" opacity=".85" transform={`rotate(-28 ${50 - rx * 0.36} ${50 - ry * 0.45})`} />
      </svg>
    );
  }

  const { cor, contorno, mesa } = lapidadas[pedra];
  const cx = contorno.reduce((s, p) => s + p[0], 0) / contorno.length;
  const cy = contorno.reduce((s, p) => s + p[1], 0) / contorno.length;
  const dentro = contorno.map(([x, y]): Ponto => [cx + (x - cx) * mesa, cy + (y - cy) * mesa]);

  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <polygon points={pts(contorno)} fill={cor} />
      {contorno.map((p, i) => {
        const j = (i + 1) % contorno.length;
        const mx = (p[0] + contorno[j][0]) / 2 - cx;
        const my = (p[1] + contorno[j][1]) / 2 - cy;
        const luz = -(mx * 0.5 + my * 0.86) / Math.hypot(mx, my);
        return (
          <polygon
            key={i}
            points={pts([p, contorno[j], dentro[j], dentro[i]])}
            fill={luz > 0 ? "#fff" : "#000"}
            opacity={(0.08 + Math.abs(luz) * 0.38).toFixed(2)}
          />
        );
      })}
      <polygon points={pts(dentro)} fill="#fff" opacity=".16" />
      <polygon points={pts([dentro[0], dentro[1], [cx, cy]])} fill="#fff" opacity=".3" />
    </svg>
  );
}
