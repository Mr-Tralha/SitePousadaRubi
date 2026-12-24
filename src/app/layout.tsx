import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const titulo = Gabarito({ subsets: ["latin"], variable: "--fonte-titulo" });
const texto = Figtree({ subsets: ["latin"], variable: "--fonte-texto" });

const descricao =
  "Pousada em Maranduba, Ubatuba, com piscina, churrasqueira, estacionamento fechado e área verde, a cerca de 850 m da Praia do Sapê. 5 apartamentos e 7 suítes.";

// Sem NEXT_PUBLIC_SITE_URL o site é tratado como demonstração e fica fora do Google.
const base =
  site.url ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Pousada Rubi | Maranduba, Ubatuba",
  description: descricao,
  alternates: site.url ? { canonical: "/" } : undefined,
  robots: site.url ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
    title: "Pousada Rubi | Maranduba, Ubatuba",
    description: descricao,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#9a1026", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
