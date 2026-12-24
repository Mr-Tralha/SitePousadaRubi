/** Todos os dados da pousada ficam aqui: edite este arquivo para atualizar o site. */
export const site = {
  nome: "Pousada Rubi",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ""),
  endereco: {
    rua: "Rua Vinte e Sete, 170",
    bairro: "Maranduba",
    cidade: "Ubatuba",
    uf: "SP",
    cep: "11682-214",
    lat: -23.525472,
    lng: -45.2277928,
  },
  instagram: "https://www.instagram.com/pousada_rubi/",
  facebook: "https://www.facebook.com/profile.php?id=100088807211779",
  booking: "https://www.booking.com/hotel/br/pousada-rubi-ubatuba1.pt-br.html",
  /** Recebe todos os pedidos de reserva do site */
  whatsappReservas: "5512997016665",
  contatos: [
    { nome: "Helena", whatsapp: "5512997016665" },
    // CONFIRMAR: o site antigo mostra (12) 9 2005-1348, mas o link abre o DDD 33.
    { nome: "Julya", whatsapp: "5533920051348" },
    { nome: "Djavan", whatsapp: "5533991306652" },
  ],
} as const;

export const enderecoCompleto = `${site.endereco.rua}, ${site.endereco.bairro}, ${site.endereco.cidade} - ${site.endereco.uf}, ${site.endereco.cep}`;

const destino = encodeURIComponent(`${site.nome}, ${enderecoCompleto}`);
export const mapas = {
  embed: `https://www.google.com/maps?q=${destino}&z=15&hl=pt-BR&output=embed`,
  google: `https://www.google.com/maps/dir/?api=1&destination=${destino}`,
  waze: `https://waze.com/ul?ll=${site.endereco.lat},${site.endereco.lng}&navigate=yes`,
};

export function linkWhatsApp(mensagem: string, numero: string = site.whatsappReservas) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

export type Pedra = "opala" | "esmeralda" | "ametista" | "safira" | "jade" | "perola";

export type Acomodacao = { nome: string; airbnb?: string };

export const apartamentos: Acomodacao[] = [
  { nome: "Apartamento 1", airbnb: "https://airbnb.com.br/h/pousadarubiapto1" },
  // CONFIRMAR: o link antigo (/h/pousadarubiapto2) não abre mais o anúncio.
  { nome: "Apartamento 2" },
  { nome: "Apartamento 3", airbnb: "https://airbnb.com.br/h/pousadarubiapto3" },
  { nome: "Apartamento 4", airbnb: "https://airbnb.com.br/h/pousadarubiapto4" },
  { nome: "Apartamento 5", airbnb: "https://airbnb.com.br/h/pousadarubiapto5" },
];

export const suites: (Acomodacao & { numero: number; pedra: Pedra; rotulo: string })[] = [
  { numero: 6, pedra: "opala", rotulo: "Opala", nome: "Suíte 6 Opala", airbnb: "https://airbnb.com.br/h/suite06opala" },
  { numero: 7, pedra: "esmeralda", rotulo: "Esmeralda", nome: "Suíte 7 Esmeralda", airbnb: "https://airbnb.com.br/h/suite07esmeralda" },
  { numero: 8, pedra: "ametista", rotulo: "Ametista", nome: "Suíte 8 Ametista", airbnb: "https://airbnb.com.br/h/suite08ametista" },
  { numero: 9, pedra: "esmeralda", rotulo: "Esmeralda", nome: "Suíte 9 Esmeralda", airbnb: "https://airbnb.com.br/h/suite09esmeralda" },
  { numero: 10, pedra: "safira", rotulo: "Safira", nome: "Suíte 10 Safira", airbnb: "https://airbnb.com.br/h/suite10safira" },
  { numero: 11, pedra: "jade", rotulo: "Jade", nome: "Suíte 11 Jade", airbnb: "https://airbnb.com.br/h/suite11jade" },
  { numero: 12, pedra: "perola", rotulo: "Pérola", nome: "Suíte 12 Pérola", airbnb: "https://airbnb.com.br/h/suite12perola" },
];

/** Kit com lençóis, cobertores e travesseiros, valores por diária */
export const roupaDeCama = { casal: "R$ 70", solteiro: "R$ 50" };

const cdnVideo = "https://video.wixstatic.com/video";
export const videos = {
  praia: `${cdnVideo}/68460c_f26cb4b9527c4d4a8fede7e1f1a0ab99/480p/mp4/file.mp4`,
  cachoeira: `${cdnVideo}/68460c_94fa92010c884834bca18526ab0b9ca5/480p/mp4/file.mp4`,
};
