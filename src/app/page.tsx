import Image from "next/image";
import {
  Bath, BedDouble, CalendarCheck, Car, Flame, Images, MapPin, Navigation, Refrigerator,
  Sofa, ToyBrick, TreePalm, Tv, Waves, Wifi, Trees, type LucideIcon,
} from "lucide-react";
import logo from "@/assets/logo.png";
import hero from "@/assets/fotos/hero-maranduba.jpg";
import piscina from "@/assets/fotos/piscina.jpg";
import rede from "@/assets/fotos/rede.jpg";
import quintal from "@/assets/fotos/quintal.jpg";
import aptoSala from "@/assets/fotos/apto-sala.jpg";
import aptoCozinha from "@/assets/fotos/apto-cozinha.jpg";
import aptoQuarto from "@/assets/fotos/apto-quarto.jpg";
import suiteCama from "@/assets/fotos/suite-cama.jpg";
import capaPraia from "@/assets/fotos/video-praia.jpg";
import capaCachoeira from "@/assets/fotos/video-cachoeira.jpg";
import { Copiar } from "@/components/copiar";
import { Galeria } from "@/components/galeria";
import { Gema } from "@/components/gema";
import { Facebook, Instagram, WhatsApp } from "@/components/icones";
import { Reserva } from "@/components/reserva";
import { Video } from "@/components/video";
import { apartamentos, enderecoCompleto, linkWhatsApp, mapas, roupaDeCama, site, suites, videos } from "@/lib/site";

const menu = [
  { href: "#acomodacoes", rotulo: "Acomodações" },
  { href: "#estrutura", rotulo: "Estrutura" },
  { href: "#fotos", rotulo: "Fotos" },
  { href: "#maranduba", rotulo: "Maranduba" },
  { href: "#localizacao", rotulo: "Como chegar" },
];

const estrutura: [LucideIcon, string][] = [
  [Waves, "Piscina"],
  [Flame, "Churrasqueira"],
  [Car, "Estacionamento fechado"],
  [ToyBrick, "Brinquedos para as crianças"],
  [Trees, "Mais de 500 m² de espaço livre"],
  [TreePalm, "Junto à natureza"],
  [Wifi, "Wi-Fi"],
  [Sofa, "Apartamentos espaçosos"],
  [Bath, "Banheiros privativos"],
  [Tv, "TV de LED 24 polegadas"],
  [Refrigerator, "Frigobar"],
  [MapPin, "Fácil localização"],
];

const externo = { target: "_blank", rel: "noopener noreferrer" };
const consultar = (nome: string) =>
  linkWhatsApp(`Olá, Helena! Vi o site da Pousada Rubi e gostaria de saber valores e datas: ${nome}.`);

export default function Pagina() {
  return (
    <>
      <a href="#conteudo" className="sr-only z-50 bg-white p-4 focus:not-sr-only focus:fixed">Pular para o conteúdo</a>

      <header className="sticky top-0 z-30 bg-white">
        <div className="faixa flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3 font-display text-xl font-bold text-rubi">
            <Image src={logo} alt="" className="size-11" priority />
            Pousada Rubi
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-6 font-medium lg:flex">
            {menu.map((m) => <a key={m.href} href={m.href} className="py-2 hover:text-rubi">{m.rotulo}</a>)}
            <a href="#reservar" className="botao min-h-11 bg-rubi py-2 text-white hover:bg-rubi-escuro">Reservar</a>
          </nav>
          <div className="flex text-rubi lg:hidden">
            <a href={site.instagram} {...externo} aria-label="Instagram" className="grid size-11 place-items-center"><Instagram className="size-6" /></a>
            <a href={site.facebook} {...externo} aria-label="Facebook" className="grid size-11 place-items-center"><Facebook className="size-6" /></a>
          </div>
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="relative isolate flex h-[72svh] min-h-[27rem] flex-col justify-end bg-mar text-white md:h-[78svh] deitado:h-auto deitado:min-h-[calc(100svh-4rem)] deitado:justify-start">
          <Image src={hero} alt="Vista aérea da baía da Maranduba, com a ilha e a faixa de areia" fill priority placeholder="blur" sizes="100vw" className="-z-10 object-cover object-[38%_50%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#04252e]/90 via-[#04252e]/35 to-transparent to-75%" />
          <div className="faixa pb-10 md:pb-28 deitado:pb-24 deitado:pt-6">
            <h1 className="text-[2.75rem] leading-none tracking-tight md:text-7xl deitado:text-4xl">Bem-vindo à <br className="deitado:hidden" />Pousada Rubi</h1>
            <p className="mt-4 max-w-md text-lg md:text-xl">
              Piscina, jardim e descanso em Ubatuba, a cerca de 850 metros da Praia do Sapê.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#reservar" className="botao bg-parede text-tinta hover:bg-white">Consultar datas</a>
              <a href="#fotos" className="botao border-2 border-white hover:bg-white hover:text-tinta">Ver fotos</a>
            </div>
          </div>
        </section>

        <section id="reservar" className="relative z-10 bg-parede-claro md:bg-transparent">
          <div className="faixa py-10 md:-mt-16 md:rounded-3xl md:bg-parede-claro md:p-8">
            <h2 className="mb-5 text-2xl md:text-3xl">Quando você vem?</h2>
            <Reserva />
          </div>
        </section>

        <section className="secao">
          <div className="faixa grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2>Um lugar tranquilo para ficar com quem você ama</h2>
              <div className="mt-6 space-y-4 text-lg text-tinta-suave">
                <p>
                  A Pousada Rubi foi inaugurada em dezembro de 2022, em uma região tranquila de Ubatuba, cercada pela
                  natureza e próxima às mais belas praias do litoral norte.
                </p>
                <p>
                  São apartamentos e suítes modernos, piscina, churrasqueira, estacionamento fechado e amplo espaço para toda a
                  família. Venha descansar, aproveitar as praias e criar boas lembranças: aqui você é recebido com
                  carinho e hospitalidade.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-[auto_auto_1fr] gap-4 sm:grid-cols-3">
                {[["12", "acomodações"], ["850 m", "da Praia do Sapê"], ["500 m²", "ou mais de área livre"]].map(([n, t]) => (
                  <div key={t} className="flex flex-col-reverse justify-end">
                    <dt className="text-sm leading-snug text-tinta-suave">{t}</dt>
                    <dd className="whitespace-nowrap font-display text-[1.7rem] font-bold text-rubi sm:text-4xl">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid grid-cols-5 gap-3 md:gap-4">
              <Image src={piscina} alt="Piscina da pousada em frente às varandas" placeholder="blur" sizes="(min-width: 1024px) 540px, 100vw" className="col-span-5 aspect-3/2 rounded-3xl object-cover" />
              {/* Sem h-full direto na foto: no iPhone ele mede o mosaico inteiro e a foto invade o texto. */}
              <div className="relative overflow-hidden rounded-3xl col-span-3">
                <Image src={rede} alt="Rede na varanda" fill placeholder="blur" sizes="(min-width: 1024px) 320px, 60vw" className="object-cover" />
              </div>
              <div className="relative overflow-hidden rounded-3xl col-span-2 aspect-4/5">
                <Image src={quintal} alt="Jardim com balanços" fill placeholder="blur" sizes="(min-width: 1024px) 210px, 40vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section id="acomodacoes" className="relative overflow-hidden bg-rubi text-white">
          <Gema pedra="rubi" className="pointer-events-none absolute -right-24 -top-20 size-80 opacity-60 md:-right-20 md:-top-40 md:size-[38rem]" />
          <div className="faixa secao relative">
            <h2 className="max-w-[15ch]">Sete suítes com nome de joia</h2>
            <p className="mt-4 max-w-xl text-lg text-white/90">
              Cada suíte acomoda um casal, com duas camas box de solteiro unidas, e tem banheiro privativo.
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
              {suites.map((s) => (
                <li key={s.numero} className="flex flex-col rounded-3xl bg-white p-4 text-tinta md:p-5">
                  <Gema pedra={s.pedra} className="size-16 md:size-20" />
                  <h3 className="mt-4 text-xl leading-tight md:text-2xl">
                    <span className="block font-sans text-sm font-medium text-tinta-suave">Suíte {s.numero}</span>
                    {s.rotulo}
                  </h3>
                  <Acoes nome={s.nome} airbnb={s.airbnb} className="mt-3 flex-col sm:flex-row" />
                </li>
              ))}
              <li className="relative min-h-52 overflow-hidden rounded-3xl">
                <Image src={suiteCama} alt="Suíte com cama de casal e porta para o jardim" fill placeholder="blur" sizes="(min-width: 1024px) 270px, 50vw" className="object-cover object-[75%_50%]" />
              </li>
            </ul>
          </div>
        </section>

        <section className="secao">
          <div className="faixa grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="grid grid-cols-5 gap-3 md:gap-4">
              <Image src={aptoSala} alt="Apartamento com bancada, camas e ventilador" placeholder="blur" sizes="(min-width: 1024px) 540px, 100vw" className="col-span-5 aspect-3/2 rounded-3xl object-cover" />
              <div className="relative overflow-hidden rounded-3xl col-span-2 aspect-4/5">
                <Image src={aptoCozinha} alt="Cozinha do apartamento" fill placeholder="blur" sizes="(min-width: 1024px) 210px, 40vw" className="object-cover" />
              </div>
              <div className="relative overflow-hidden rounded-3xl col-span-3">
                <Image src={aptoQuarto} alt="Quarto do apartamento" fill placeholder="blur" sizes="(min-width: 1024px) 320px, 60vw" className="object-cover" />
              </div>
            </div>
            <div>
              <h2>Cinco apartamentos para trazer a família</h2>
              <p className="mt-4 text-lg text-tinta-suave">Espaçosos e com banheiro privativo. Consulte a capacidade e os valores de cada um.</p>
              <ul className="mt-6 divide-y divide-tinta/15 border-y border-tinta/15">
                {apartamentos.map((a) => (
                  <li key={a.nome} className="flex flex-wrap items-center justify-between gap-x-4 py-2">
                    <h3 className="text-lg">{a.nome}</h3>
                    <Acoes nome={a.nome} airbnb={a.airbnb} className="gap-x-5" />
                  </li>
                ))}
              </ul>
              <p className="mt-6">
                Também estamos no{" "}
                <a href={site.booking} {...externo} className="font-semibold text-rubi underline underline-offset-4">Booking.com</a>.
              </p>
            </div>
          </div>
        </section>

        <section id="estrutura" className="bg-parede-claro">
          <div className="faixa secao">
            <h2 className="max-w-[18ch]">O que você encontra na pousada</h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-4">
              {estrutura.map(([Icone, nome]) => (
                <li key={nome} className="flex flex-col gap-2 font-semibold leading-snug md:flex-row md:items-center md:gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-parede text-tinta"><Icone className="size-6" aria-hidden /></span>
                  {nome}
                </li>
              ))}
            </ul>
            <div className="mt-12 grid gap-6 rounded-3xl bg-white p-6 md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:p-8">
              <div>
                <h3 className="flex items-center gap-3 text-2xl"><BedDouble className="size-7 shrink-0 text-rubi" aria-hidden /> Traga sua roupa de cama e banho</h3>
                <p className="mt-3 text-tinta-suave">
                  Para manter a diária mais acessível, lençóis, fronhas, travesseiros, cobertores e toalhas não estão
                  incluídos. Se preferir, oferecemos um kit com lençóis, cobertores e travesseiros, conforme a
                  disponibilidade. Consulte antes de reservar.
                </p>
              </div>
              <dl className="flex gap-8">
                {[["Cama de casal", roupaDeCama.casal], ["Cama de solteiro", roupaDeCama.solteiro]].map(([t, v]) => (
                  <div key={t} className="flex flex-col-reverse justify-end">
                    <dt className="text-sm text-tinta-suave">{t},<br />por diária</dt>
                    <dd className="font-display text-3xl font-bold text-rubi">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="fotos" className="secao">
          <div className="faixa">
            <h2>Galeria de fotos</h2>
            <Galeria />
          </div>
        </section>

        <section id="maranduba" className="bg-mar text-white">
          <div className="faixa secao">
            <h2 className="max-w-[16ch]">Praia de manhã, cachoeira à tarde</h2>
            <p className="mt-4 max-w-xl text-lg text-white/90">Conheça a Praia Maranduba e as cachoeiras da região antes de fazer as malas.</p>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <Video src={videos.praia} capa={capaPraia} titulo="Conheça a Praia Maranduba" />
              <Video src={videos.cachoeira} capa={capaCachoeira} titulo="Conheça as cachoeiras" />
            </div>
          </div>
        </section>

        <section id="localizacao" className="bg-mar-claro">
          <div className="faixa secao grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2>Como chegar</h2>
              <address className="mt-5 text-lg not-italic">
                {site.endereco.rua}, {site.endereco.bairro}<br />
                {site.endereco.cidade} - {site.endereco.uf}, CEP {site.endereco.cep}
              </address>
              <Copiar texto={enderecoCompleto} />
              <h3 className="mt-6 text-xl">Dica para pegar a rua asfaltada</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 marker:font-bold marker:text-rubi">
                <li>No GPS, vá primeiro até a <strong>Rua Vinte e Três, Maranduba</strong>.</li>
                <li>Depois, siga para a <strong>Rua Vinte e Sete, 170, Maranduba</strong>.</li>
              </ol>
              <p className="mt-4">A pé, são cerca de 850 metros da pousada até a praia.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={mapas.google} {...externo} className="botao bg-mar text-white hover:bg-tinta"><Navigation className="size-5" aria-hidden /> Google Maps</a>
                <a href={mapas.waze} {...externo} className="botao border-2 border-mar text-mar hover:bg-mar hover:text-white">Waze</a>
              </div>
            </div>
            <div className="relative h-80 overflow-hidden rounded-3xl bg-white lg:h-auto lg:min-h-96">
              <iframe src={mapas.embed} title="Mapa com a localização da Pousada Rubi" loading="lazy" className="absolute inset-0 size-full border-0" />
            </div>
          </div>
        </section>

        <section id="contato" className="secao">
          <div className="faixa">
            <h2>Fale com a gente</h2>
            <ul className="mt-8 grid gap-3 md:grid-cols-3 md:gap-4">
              {site.contatos.map((c) => (
                <li key={c.nome}>
                  <a href={linkWhatsApp(`Olá, ${c.nome}! Vi o site da Pousada Rubi e gostaria de mais informações.`, c.whatsapp)} {...externo}
                    className="flex min-h-20 items-center justify-between gap-4 rounded-3xl border-2 border-rubi px-6 py-4 text-rubi transition-colors hover:bg-rubi hover:text-white">
                    <span><span className="block font-display text-2xl font-bold">{c.nome}</span>Chamar no WhatsApp</span>
                    <WhatsApp className="size-8 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-rubi-escuro pb-24 text-white lg:pb-0">
        <div className="faixa flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Image src={logo} alt="" className="size-20" />
            <div>
              <p className="font-display text-2xl font-bold">Pousada Rubi</p>
              <p className="text-wrap text-white/85">{site.endereco.rua}, {site.endereco.bairro}<br />{site.endereco.cidade} - {site.endereco.uf}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6">
            <a href={site.instagram} {...externo} className="inline-flex min-h-11 items-center gap-2 hover:underline"><Instagram /> Instagram</a>
            <a href={site.facebook} {...externo} className="inline-flex min-h-11 items-center gap-2 hover:underline"><Facebook /> Facebook</a>
          </div>
          <p className="text-sm text-white/85">© {new Date().getFullYear()} Pousada Rubi</p>
        </div>
      </footer>

      <nav aria-label="Atalhos" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-tinta/15 bg-white pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] text-xs font-semibold lg:hidden">
        {([[BedDouble, "Acomodações", "#acomodacoes"], [Images, "Fotos", "#fotos"], [MapPin, "Como chegar", "#localizacao"], [CalendarCheck, "Reservar", "#reservar"]] as const).map(([Icone, rotulo, href]) => (
          <a key={href} href={href} className="flex h-16 flex-col items-center justify-center gap-1 last:bg-rubi last:text-white active:opacity-70 deitado:h-12 deitado:flex-row deitado:gap-2">
            <Icone className="size-6" aria-hidden />{rotulo}
          </a>
        ))}
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
    </>
  );
}

function Acoes({ nome, airbnb, className = "" }: { nome: string; airbnb?: string; className?: string }) {
  const link = "inline-flex min-h-11 items-center gap-1.5 font-semibold text-rubi underline-offset-4 hover:underline";
  return (
    <div className={`flex gap-x-4 ${className}`}>
      <a href={consultar(nome)} {...externo} className={link} aria-label={`Consultar ${nome} no WhatsApp`}><WhatsApp className="size-4" /> Consultar</a>
      {airbnb && <a href={airbnb} {...externo} className={link} aria-label={`Ver ${nome} no Airbnb`}>Airbnb</a>}
    </div>
  );
}

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.nome,
  url: site.url,
  telephone: `+${site.whatsappReservas}`,
  numberOfRooms: apartamentos.length + suites.length,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.endereco.rua,
    addressLocality: `${site.endereco.cidade} (${site.endereco.bairro})`,
    addressRegion: site.endereco.uf,
    postalCode: site.endereco.cep,
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.endereco.lat, longitude: site.endereco.lng },
  sameAs: [site.instagram, site.facebook, site.booking],
  amenityFeature: estrutura.slice(0, 7).map(([, name]) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
};
