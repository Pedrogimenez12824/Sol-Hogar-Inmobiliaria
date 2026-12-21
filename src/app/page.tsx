import Link from "next/link";
import Image from "next/image";
import {
  BotonContorno,
  BotonLleno,
  Contacto,
  Pagina,
  TituloSeccion,
} from "@/components/sites/solyhogar/bloques";
import { datos, inmuebles, servicios, valores } from "@/components/sites/solyhogar/datos";
import { formatoFecha, noticias } from "@/components/sites/solyhogar/noticias";
import { InmuebleCard } from "@/components/sites/solyhogar/inmueble-card";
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
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(201,164,108,0.16),transparent_62%)]" />

      <div className="flex flex-col items-center text-center">
        <LogoStacked />
        <h1 className="mt-6 sm:mt-8 font-brand text-[2.6rem] font-medium leading-[1.05] text-cream sm:text-[3.4rem] 2xl:text-[4rem]">
          {datos.eslogan}
          <span className="mt-2 block font-script text-[3.6rem] font-normal text-gold sm:text-[4.6rem] 2xl:text-[5.5rem]">
            {datos.esloganScript}
          </span>
        </h1>
        <p className="mt-6 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-cream/60 sm:text-[0.75rem] sm:tracking-[0.35em]">
          Compra <span className="mx-1.5 text-gold sm:mx-2">·</span> Venta <span className="mx-1.5 text-gold sm:mx-2">·</span> Alquiler{" "}
          <span className="mx-1.5 text-gold sm:mx-2">·</span> Valoraciones
        </p>
        <div className="mt-7 flex w-full max-w-[520px] flex-col gap-3 sm:flex-row sm:justify-center">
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
      titulo: "Busco casa",
      texto: "Mira los pisos, casas y locales que llevamos. Si no ves lo que buscas, cuéntanoslo y te avisamos cuando entre algo que encaje.",
      enlace: "/inmuebles",
      cta: "Ver inmuebles",
      fondo: "bg-[#f1ebdf]",
    },
    {
      id: "valoracion",
      etiqueta: "Vender",
      titulo: "Quiero vender",
      texto: "Vamos a ver tu casa y te decimos un precio real según lo que se está vendiendo en tu zona. Gratis y sin compromiso.",
      enlace: "/valoracion",
      cta: "Pedir valoración",
      fondo: "bg-[#e5ecef]",
    },
  ];
  return (
    <section className="bg-ink px-4 py-16 sm:px-[45px] sm:py-20">
      <div className="mx-auto grid max-w-[1350px] gap-6 md:grid-cols-2 md:gap-8">
        {tarjetas.map(({ id, etiqueta, titulo, texto, enlace, cta, fondo }) => (
          <Link
            key={id}
            id={id}
            href={enlace}
            className={`group flex scroll-mt-24 flex-col rounded-[20px] p-8 transition-shadow hover:shadow-[0_10px_30px_rgba(40,30,15,0.12)] sm:p-12 ${fondo}`}
          >
            <div className="flex flex-col">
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

function Inmuebles() {
  if (inmuebles.length === 0) {
    return (
      <section id="inmuebles" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-24">
        <div className="mx-auto grid max-w-[1350px] gap-10 rounded-[20px] bg-panel p-8 shadow-[0_6px_24px_rgba(40,30,15,0.08)] sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div>
            <TituloSeccion className="mt-0">Estamos preparando las primeras viviendas</TituloSeccion>
            <p className="mt-5 max-w-xl leading-[1.8] text-cream/75 sm:text-[1.05rem]">
              Muy pronto verás aquí los pisos y casas que llevamos. Si buscas algo concreto, dinos zona, presupuesto y
              lo que necesitas, y te avisamos antes de publicarlo.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <BotonLleno href="/contacto">Dime qué buscas</BotonLleno>
            <BotonContorno href="/valoracion">Quiero vender mi casa</BotonContorno>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="inmuebles" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto max-w-[1350px]">
        <TituloSeccion className="mt-0 text-center">Inmuebles destacados{datos.ciudad ? ` en ${datos.ciudad}` : ""}</TituloSeccion>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {inmuebles.slice(0, 4).map((p) => (
            <InmuebleCard key={p.id} inmueble={p} />
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <BotonContorno href="/inmuebles">Ver todos los inmuebles</BotonContorno>
        </div>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section className="bg-ink px-4 py-12 sm:px-[45px]">
      <div className="oscuro relative mx-auto grid max-w-[1350px] overflow-hidden rounded-[20px] bg-ink md:min-h-[420px] md:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-square max-h-[420px] w-full md:aspect-auto md:max-h-none">
          <Image
            src="/sites/solyhogar/logo-dorado.jpg"
            alt="Sol & Hogar Inmobiliaria"
            fill
            sizes="(min-width:768px) 600px, 100vw"
            className="object-contain p-4 mix-blend-lighten [mask-image:radial-gradient(circle_closest-side,black_70%,transparent)] md:p-6"
          />
        </div>
        <div className="relative flex flex-col items-end justify-end gap-6 p-8 pt-2 text-right sm:p-12 md:pt-12">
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
          <TituloSeccion className="mt-0">Consejos para comprar y vender</TituloSeccion>
          <EnlaceFlecha href="/noticias">Ver todas</EnlaceFlecha>
        </div>
        <div className={`mt-12 grid gap-8 ${noticias.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {noticias.slice(0, 3).map((n) => (
            <Link key={n.slug} href={`/noticias/${n.slug}`} className="group flex flex-col overflow-hidden rounded-[20px] bg-panel shadow-[0_6px_24px_rgba(40,30,15,0.08)]">
              {n.imagen && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={n.imagen}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
          <TituloSeccion className="mt-0">Hola, soy Santiago</TituloSeccion>
          <div className="mt-6 max-w-xl space-y-5 font-light leading-[1.85] text-cream/75 sm:text-[1.05rem]">
            <p>
              Monté Sol &amp; Hogar porque comprar o vender una casa no debería ser un lío. Quiero que sepas en todo
              momento cómo va lo tuyo, qué falta y cuánto queda.
            </p>
            <p>
              Llevo pocas viviendas a la vez para poder dedicarles tiempo de verdad: las fotos, las visitas, los papeles y
              la firma en notaría. Si me llamas, te cojo yo.
            </p>
          </div>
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
        <figure className="mx-auto w-full max-w-[420px] lg:mx-0 lg:justify-self-end">
          <div className="rounded-[24px] bg-panel p-3 shadow-[0_6px_24px_rgba(40,30,15,0.08)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-black">
              <Image
                src="/sites/solyhogar/santiago.jpg"
                alt={datos.fundador ? `${datos.fundador}, fundador de Sol & Hogar Inmobiliaria` : "Fundador de Sol & Hogar Inmobiliaria"}
                fill
                className="object-cover object-center"
                sizes="(min-width:1024px) 400px, 100vw"
              />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

function Valores() {
  return (
    <section className="bg-ink px-4 py-20 sm:px-[45px] sm:py-24">
      <div className="mx-auto grid max-w-[1350px] gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <TituloSeccion className="mt-0">Así trabajamos</TituloSeccion>
          <p className="mt-5 max-w-sm leading-[1.8] text-cream/75">
            Sin promesas raras ni prisas: lo que te decimos el primer día es lo que hacemos.
          </p>
        </div>
        <dl className="divide-y divide-cream/15 border-y border-cream/15">
          {valores.map((v) => (
            <div key={v.titulo} className="grid gap-2 py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-10">
              <dt className="font-brand text-[1.6rem] font-medium leading-tight text-cream">{v.titulo}</dt>
              <dd className="leading-[1.75] text-cream/75">{v.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TituloSeccion className="mt-0">En qué te ayudamos</TituloSeccion>
          <EnlaceFlecha href="/servicios">Todos los servicios</EnlaceFlecha>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((s) => {
            return (
              <Link
                key={s.titulo}
                href={s.enlace}
                className="group flex flex-col rounded-[20px] bg-panel p-8 shadow-[0_6px_24px_rgba(40,30,15,0.08)] transition-shadow hover:shadow-[0_10px_30px_rgba(40,30,15,0.12)]"
              >
                <h3 className="font-brand text-[1.6rem] font-medium leading-tight text-cream">{s.titulo}</h3>
                <p className="mt-3 flex-1 leading-[1.75] text-cream/75">{s.texto}</p>
                <span className="mt-6 self-start text-[0.95rem] font-medium text-gold underline decoration-gold/40 underline-offset-[6px] transition-colors group-hover:decoration-gold">
                  {s.cta}
                  </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Pagina>
      <Hero />
      <Accesos />
      <Inmuebles />
      <Banner />
      <Nosotros />
      <Valores />
      <Servicios />
      <Contacto />
      <Noticias />
    </Pagina>
  );
}
