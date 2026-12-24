import type { StaticImageData } from "next/image";
import piscina from "@/assets/fotos/piscina.jpg";
import piscinaJardim from "@/assets/fotos/piscina-jardim.jpg";
import ducha from "@/assets/fotos/ducha.jpg";
import duchaPiscina from "@/assets/fotos/ducha-piscina.jpg";
import quintal from "@/assets/fotos/quintal.jpg";
import balanco from "@/assets/fotos/balanco.jpg";
import varanda from "@/assets/fotos/varanda.jpg";
import suitesExterna from "@/assets/fotos/suites-externa.jpg";
import rede from "@/assets/fotos/rede.jpg";
import areaMesa from "@/assets/fotos/area-mesa.jpg";
import churrasqueira from "@/assets/fotos/churrasqueira.jpg";
import estacionamento from "@/assets/fotos/estacionamento.jpg";
import fachada from "@/assets/fotos/fachada.jpg";
import suiteCama from "@/assets/fotos/suite-cama.jpg";
import suiteTv from "@/assets/fotos/suite-tv.jpg";
import suiteVentilador from "@/assets/fotos/suite-ventilador.jpg";
import suitePorta from "@/assets/fotos/suite-porta.jpg";
import suiteCorredor from "@/assets/fotos/suite-corredor.jpg";
import suiteJanela from "@/assets/fotos/suite-janela.jpg";
import banheiroSuite from "@/assets/fotos/banheiro-suite.jpg";
import aptoSala from "@/assets/fotos/apto-sala.jpg";
import aptoQuarto from "@/assets/fotos/apto-quarto.jpg";
import aptoBancada from "@/assets/fotos/apto-bancada.jpg";
import aptoCozinha from "@/assets/fotos/apto-cozinha.jpg";
import aptoCorredor from "@/assets/fotos/apto-corredor.jpg";
import aptoCamas from "@/assets/fotos/apto-camas.jpg";
import banheiroApto from "@/assets/fotos/banheiro-apto.jpg";
import praia from "@/assets/fotos/praia-maranduba.jpg";
import baia from "@/assets/fotos/hero-maranduba.jpg";

export type Categoria = "Área externa" | "Suítes" | "Apartamentos" | "Praia";
export type Foto = { src: StaticImageData; alt: string; categoria: Categoria };

const f = (src: StaticImageData, alt: string, categoria: Categoria): Foto => ({ src, alt, categoria });

export const fotos: Foto[] = [
  f(piscina, "Piscina em frente às varandas com redes", "Área externa"),
  f(piscinaJardim, "Piscina vista do jardim, com a serra ao fundo", "Área externa"),
  f(suiteCama, "Suíte com cama de casal e porta para o jardim", "Suítes"),
  f(rede, "Rede na varanda", "Área externa"),
  f(quintal, "Jardim com balanços e flores", "Área externa"),
  f(aptoSala, "Apartamento com bancada, camas e ventilador", "Apartamentos"),
  f(varanda, "Varanda das suítes com pilares de madeira", "Área externa"),
  f(churrasqueira, "Cozinha externa com mesa, fogão e armários", "Área externa"),
  f(suiteVentilador, "Suíte com ventilador de teto e cabeceira estofada", "Suítes"),
  f(aptoCozinha, "Cozinha do apartamento com armários e frigobar", "Apartamentos"),
  f(praia, "Banhistas na Praia Maranduba", "Praia"),
  f(baia, "Baía da Maranduba vista do alto", "Praia"),
  f(suiteTv, "Suíte com TV na parede", "Suítes"),
  f(balanco, "Balanços para as crianças no gramado", "Área externa"),
  f(aptoQuarto, "Quarto do apartamento com cama de casal", "Apartamentos"),
  f(ducha, "Ducha ao lado da piscina", "Área externa"),
  f(suitesExterna, "Fachada das suítes com varanda e gramado", "Área externa"),
  f(suitePorta, "Suíte com TV e porta de madeira", "Suítes"),
  f(aptoBancada, "Bancada e frigobar do apartamento", "Apartamentos"),
  f(areaMesa, "Mesa na varanda coberta", "Área externa"),
  f(suiteCorredor, "Entrada da suíte com nicho e TV", "Suítes"),
  f(aptoCorredor, "Cozinha do apartamento vista da entrada", "Apartamentos"),
  f(duchaPiscina, "Área da piscina com a cozinha externa ao fundo", "Área externa"),
  f(suiteJanela, "Suíte com janela e porta para o jardim", "Suítes"),
  f(aptoCamas, "Camas de solteiro arrumadas", "Apartamentos"),
  f(banheiroSuite, "Banheiro privativo com chuveiro elétrico", "Suítes"),
  f(fachada, "Entrada da Pousada Rubi", "Área externa"),
  f(banheiroApto, "Banheiro privativo do apartamento", "Apartamentos"),
  f(estacionamento, "Estacionamento interno fechado", "Área externa"),
];
