import Link from "next/link";
import Image from "next/image";
import {
  BotonContorno,
  BotonLleno,
  Contacto,
  Pagina,
  TituloSeccion,
} from "@/components/sites/solyhogar/bloques";
import { datos, servicios } from "@/components/sites/solyhogar/datos";
import { formatoFecha, noticias } from "@/components/sites/solyhogar/noticias";
import { AsiTrabajamos } from "@/components/sites/solyhogar/asi-trabajamos";
import { Destacados } from "@/components/sites/solyhogar/destacados";
import { InstagramIcon, LogoStacked } from "@/components/sites/solyhogar/logo";

function EnlaceFlecha({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-[0.95rem] font-medium text-gold underline decoration-gold/40 underline-offset-[6px] transition-colors hover:decoration-gold"
    >
      {children}
    </Link>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="oscuro relative isolate flex items-center justify-center overflow-hidden bg-ink px-4 py-12 sm:min-h-[560px] sm:py-14"
    >
      <div data-sh-parallax className="absolute inset-0 -z-20">
        <Image
          src="/sites/solyhogar/foto-casa-noche.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="sh-tono sh-par-foto object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,rgba(29,26,23,0.78)_0%,rgba(29,26,23,0.9)_60%,rgba(29,26,23,0.97)_100%)]" />

      <div className="flex flex-col items-center text-center">
        <div className="sh-reveal"><LogoStacked /></div>
        <h1 style={{ "--sh-i": 1 } as React.CSSProperties} className="sh-reveal mt-6 sm:mt-8 font-brand text-[2.6rem] font-medium leading-[1.05] text-cream sm:text-[3.4rem] 2xl:text-[4rem]">
          {datos.eslogan}
          <span className="mt-2 block font-script text-[3.6rem] font-normal text-gold sm:text-[4.6rem] 2xl:text-[5.5rem]">
            {datos.esloganScript}
          </span>
        </h1>
        <p style={{ "--sh-i": 2 } as React.CSSProperties} className="sh-reveal mt-6 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-cream/60 sm:text-[0.75rem] sm:tracking-[0.35em]">
          Compra <span className="mx-1.5 text-gold sm:mx-2">·</span> Venta <span className="mx-1.5 text-gold sm:mx-2">·</span> Alquiler{" "}
          <span className="mx-1.5 text-gold sm:mx-2">·</span> Valoraciones
        </p>
        <div style={{ "--sh-i": 3 } as React.CSSProperties} className="sh-reveal mt-7 flex w-full max-w-[520px] flex-col gap-3 sm:flex-row sm:justify-center">
          <BotonLleno href="/valoracion" className="sm:px-7">
            Valora tu casa gratis
          </BotonLleno>
          <BotonContorno href="/inmuebles" className="sm:px-7">
            Ver inmuebles
          </BotonContorno>
        </div>
      </div>
    </section>
  );
}

function Accesos() {
  const tarjetas = [
    {
      id: "comprar",
      etiqueta: "Comprar o alquilar",
      titulo: "Encuentra tu vivienda",
      texto: "Consulta los pisos, casas y locales que tenemos a la venta. Si no encuentras lo que buscas, cuéntanoslo y te avisaremos cuando tengamos algo que encaje.",
      enlace: "/inmuebles",
      cta: "Ver inmuebles",
      fondo: "bg-[#2b2620]",
      foto: "/sites/solyhogar/foto-salon-calido.jpg",
    },
    {
      id: "valoracion",
      etiqueta: "Vender",
      titulo: "Vende tu vivienda",
      texto: "Visitamos tu vivienda y te damos un precio realista, basado en las ventas recientes de tu zona. Gratis y sin compromiso.",
      enlace: "/valoracion",
      cta: "Pedir valoración",
      fondo: "bg-[#232729]",
      foto: "/sites/solyhogar/foto-llaves.jpg",
    },
  ];
  return (
    <section className="bg-ink px-4 py-16 sm:px-[45px] sm:py-20">
      <div className="mx-auto grid max-w-[1350px] gap-6 md:grid-cols-2 md:gap-8">
        {tarjetas.map(({ id, etiqueta, titulo, texto, enlace, cta, fondo, foto }, i) => (
          <Link
            key={id}
            id={id}
            href={enlace}
            style={{ "--sh-i": i } as React.CSSProperties}
            className={`sh-reveal group flex scroll-mt-24 flex-col overflow-hidden rounded-[20px] border border-gold/10 ${fondo}`}
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={foto}
                alt=""
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                className="sh-tono object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col p-8 sm:p-10">
              <p className="text-sm text-cream/70">{etiqueta}</p>
              <h2 className="mt-1 font-brand text-[2.2rem] font-medium leading-tight text-cream sm:text-[2.6rem]">{titulo}</h2>
              <p className="mt-4 max-w-md leading-[1.75] text-cream/75">{texto}</p>
              <span className="mt-6 self-start text-[0.95rem] font-medium text-gold underline decoration-gold/40 underline-offset-[6px] transition-colors group-hover:decoration-gold">
                {cta}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// Párrafos cuyas palabras se van iluminando al bajar (data-sh-palabras en animaciones-motor.js)
function TextoQueSeEnciende({ parrafos, className }: { parrafos: string[]; className?: string }) {
  const total = parrafos.reduce((n, p) => n + p.split(" ").length, 0);
  let w = 0;
  return (
    <div data-sh-palabras className={className} style={{ "--n": total } as React.CSSProperties}>
      {parrafos.map((p) => (
        <p key={p}>
          {p.split(" ").map((palabra, i) => (
            <span key={i} className="sh-palabra" style={{ "--w": w++ } as React.CSSProperties}>
              {palabra}{" "}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

function Banner() {
  return (
    <section className="bg-ink px-4 py-12 sm:px-[45px]">
      <div className="oscuro relative mx-auto grid max-w-[1350px] overflow-hidden rounded-[20px] bg-ink md:min-h-[420px] md:grid-cols-[1.1fr_1fr]">
        <div data-sh-parallax className="relative aspect-square max-h-[420px] w-full md:aspect-auto md:max-h-none">
          <Image
            src="/sites/solyhogar/logo-dorado.jpg"
            alt="Sol & Hogar Inmobiliaria"
            fill
            sizes="(min-width:768px) 600px, 100vw"
            className="sh-par-lento object-contain p-4 mix-blend-lighten [mask-image:radial-gradient(circle_closest-side,black_70%,transparent)] md:p-6"
          />
        </div>
        <div className="sh-reveal relative flex flex-col items-end justify-end gap-6 p-8 pt-2 text-right sm:p-12 md:pt-12">
          <p className="font-brand text-[2rem] font-medium leading-tight text-cream sm:text-[2.8rem]">
            ¿Buscas tu <span className="font-script text-[3rem] font-normal text-gold sm:text-[4rem]">próximo hogar</span>?
          </p>
          <BotonLleno href="/inmuebles">Ver inmuebles</BotonLleno>
        </div>
        <div className="pointer-events-none absolute inset-3 rounded-[14px] border border-gold/20 sm:inset-4" />
      </div>
    </section>
  );
}

function Noticias() {
  if (noticias.length === 0) return null;
  return (
    <section className="bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TituloSeccion className="sh-reveal mt-0">Consejos para comprar y vender</TituloSeccion>
          <EnlaceFlecha href="/noticias">Ver todas</EnlaceFlecha>
        </div>
        <div className={`mt-12 grid gap-8 ${noticias.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {noticias.slice(0, 3).map((n, i) => (
            <Link key={n.slug} href={`/noticias/${n.slug}`} style={{ "--sh-i": i } as React.CSSProperties} className="sh-reveal group flex flex-col overflow-hidden rounded-[20px] bg-panel shadow-[0_6px_24px_rgba(40,30,15,0.08)]">
              {n.imagen && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={n.imagen}
                    alt=""
                    fill
                    className="sh-tono object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width:768px) 33vw, 100vw"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.25em] text-gold">
                {n.categoria}
                <span className="mx-2 text-cream/30">|</span>
                <span className="tracking-[0.15em] text-cream/50">{formatoFecha(n.fecha)}</span>
              </p>
              <h3 className="mt-3 font-brand text-[1.65rem] font-medium leading-snug text-cream transition-colors group-hover:text-gold-light">
                {n.titulo}
              </h3>
              <p className="mt-3 flex-1 font-light leading-[1.75] text-cream/65">{n.resumen}</p>
              <span className="mt-6 self-start text-[0.95rem] font-medium text-gold underline decoration-gold/40 underline-offset-[6px] transition-colors group-hover:decoration-gold">
                Leer más
              </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Nosotros() {
  return (
    <section id="nosotros" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
        <div>
          <TituloSeccion className="sh-reveal mt-0">Hola, soy Santiago</TituloSeccion>
          <TextoQueSeEnciende
            className="mt-6 max-w-xl space-y-5 font-light leading-[1.85] text-cream/90 sm:text-[1.05rem]"
            parrafos={[
              "Fundé Sol & Hogar con un objetivo claro: que comprar o vender una vivienda sea un proceso sencillo y transparente. Quiero que sepas en todo momento cómo avanza tu operación, qué falta y cuánto queda.",
              "Trabajo con un número reducido de inmuebles para dedicar a cada uno la atención que merece: reportaje fotográfico, visitas, documentación y firma en notaría. Y cuando llamas, soy yo quien te atiende personalmente.",
            ]}
          />
          {datos.fundador && <p className="mt-8 font-script text-4xl text-gold">{datos.fundador}</p>}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <BotonContorno href="/quienes-somos">Conócenos</BotonContorno>
            <a
              href={datos.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-cream/70 transition-colors hover:text-gold"
            >
              <InstagramIcon className="size-5 text-gold" />@{datos.instagramUsuario}
            </a>
          </div>
        </div>
        <figure className="sh-reveal mx-auto w-full max-w-[420px] lg:mx-0 lg:justify-self-end">
          <div className="rounded-[24px] bg-panel p-3 shadow-[0_6px_24px_rgba(40,30,15,0.08)]">
            <div data-sh-parallax className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-black">
              <Image
                src="/sites/solyhogar/santiago.jpg"
                alt={datos.fundador ? `${datos.fundador}, fundador de Sol & Hogar Inmobiliaria` : "Fundador de Sol & Hogar Inmobiliaria"}
                fill
                className="sh-par-foto object-cover object-center"
                sizes="(min-width:1024px) 400px, 100vw"
              />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

const tonosPila = ["bg-[#2b2620]", "bg-[#232729]", "bg-panel", "bg-[#2d2924]"];
const fotosPila = [
  "/sites/solyhogar/foto-salon-diseno.jpg",
  "/sites/solyhogar/foto-casa-moderna.jpg",
  "/sites/solyhogar/foto-casa-atardecer.jpg",
  "/sites/solyhogar/foto-firma.jpg",
];

function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto grid max-w-[1350px] gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-[130px] lg:self-start">
          <TituloSeccion className="sh-reveal mt-0">En qué te ayudamos</TituloSeccion>
          <p className="sh-reveal mt-5 max-w-sm leading-[1.8] text-cream/75" style={{ "--sh-i": 1 } as React.CSSProperties}>
            Desde la primera llamada hasta el día de la firma: te ayudamos a comprar, vender o saber cuánto vale tu casa.
          </p>
          <div className="sh-reveal mt-6" style={{ "--sh-i": 2 } as React.CSSProperties}>
            <EnlaceFlecha href="/servicios">Todos los servicios</EnlaceFlecha>
          </div>
        </div>
        <ol data-sh-pila className="sh-pila">
          {servicios.map((s, i) => (
            <li key={s.titulo} className="sh-pila__carta" style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={s.enlace}
                className={`group grid overflow-hidden rounded-[20px] border border-gold/15 shadow-[0_-12px_40px_rgba(0,0,0,0.35)] sm:min-h-[300px] sm:grid-cols-[1.25fr_1fr] ${tonosPila[i % tonosPila.length]}`}
              >
                <div className="relative h-36 overflow-hidden sm:order-2 sm:h-auto">
                  <Image
                    src={fotosPila[i % fotosPila.length]}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 300px, (min-width:640px) 40vw, 100vw"
                    className="sh-tono object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-col p-7 sm:p-9">
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-brand text-[1.8rem] font-medium leading-tight text-cream sm:text-[2.1rem]">{s.titulo}</h3>
                  <span className="pt-2 font-brand text-xl text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 max-w-md flex-1 leading-[1.8] text-cream/75 sm:text-[1.05rem]">{s.texto}</p>
                <span className="mt-6 self-start text-[0.95rem] font-medium text-gold underline decoration-gold/40 underline-offset-[6px] transition-colors group-hover:decoration-gold">
                  {s.cta}
                </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Pagina>
      <Hero />
      <Accesos />
      <Destacados />
      <Banner />
      <Nosotros />
      <AsiTrabajamos />
      <Servicios />
      <Contacto />
      <Noticias />
    </Pagina>
  );
}
