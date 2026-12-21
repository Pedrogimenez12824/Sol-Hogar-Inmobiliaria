import { ChevronLeft, ChevronRight } from "lucide-react";
import { BotonLleno, TituloSeccion } from "./bloques";
import { datos, inmuebles } from "./datos";
import { InmuebleCard } from "./inmueble-card";
import { LogoMark } from "./logo";
import { ActivarCarrusel } from "./activar-carrusel";

const dosCifras = (n: number) => String(n).padStart(2, "0");

// Inmuebles destacados en carrusel lateral: se desliza con el dedo, arrastrando o con las flechas.
export function Destacados() {
  const huecos = inmuebles.length === 0;
  const total = (huecos ? 4 : Math.min(inmuebles.length, 8)) + 1; // + tarjeta final

  return (
    <section id="inmuebles" className="sh-carrusel scroll-mt-16 bg-ink-2 py-20 sm:py-28" aria-labelledby="destacados-titulo">
      <div className="mx-auto flex max-w-[1350px] flex-wrap items-end justify-between gap-6 px-4 sm:px-[45px]">
        <TituloSeccion className="sh-reveal mt-0">
          <span id="destacados-titulo">Inmuebles destacados{datos.ciudad ? ` en ${datos.ciudad}` : ""}</span>
        </TituloSeccion>
        <div className="sh-carrusel__controles flex items-center gap-5">
          <p className="text-sm tabular-nums text-cream/70" aria-hidden="true">
            <span className="sh-carrusel__actual text-gold">01</span> / {dosCifras(total)}
          </p>
          <div className="flex gap-2">
            <button type="button" data-sh-ant aria-label="Anterior" className="sh-carrusel__flecha">
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button type="button" data-sh-sig aria-label="Siguiente" className="sh-carrusel__flecha">
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <ul className="sh-carrusel__pista" tabIndex={0} aria-label="Inmuebles destacados (desliza para ver más)">
        {huecos
          ? Array.from({ length: 4 }, (_, i) => (
              <li key={i} className="sh-carrusel__slide">
                <div className="overflow-hidden rounded-[20px] bg-panel">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(160deg,#2d2924_0%,#3a3229_100%)]">
                    <div className="sh-carrusel__foto absolute inset-0">
                      <LogoMark className="absolute inset-0 m-auto w-28 opacity-60" />
                    </div>
                    <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-gold">
                      Próximamente
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-brand text-2xl font-medium text-cream/85">Nuevo inmueble</p>
                    <p className="mt-1 text-sm text-cream/60">Muy pronto disponible</p>
                  </div>
                </div>
              </li>
            ))
          : inmuebles.slice(0, 8).map((p) => (
              <li key={p.id} className="sh-carrusel__slide">
                <InmuebleCard inmueble={p} />
              </li>
            ))}
        <li className="sh-carrusel__slide">
          <div className="flex h-full min-h-[300px] flex-col justify-between rounded-[20px] border border-gold/25 bg-[radial-gradient(circle_at_80%_0%,rgba(201,164,108,0.16),transparent_60%)] p-8">
            <p className="font-brand text-[2rem] font-medium leading-tight text-cream">
              {huecos ? "¿Buscas algo concreto?" : "¿No es lo que buscas?"}
            </p>
            <div>
              <p className="mb-6 leading-[1.75] text-cream/75">
                Indícanos la zona, tu presupuesto y lo que necesitas, y te avisaremos en cuanto tengamos algo que encaje.
              </p>
              <BotonLleno href={huecos ? "/contacto" : "/inmuebles"}>{huecos ? "Cuéntanos qué buscas" : "Ver todos"}</BotonLleno>
            </div>
          </div>
        </li>
      </ul>

      <div className="mx-auto mt-10 max-w-[1350px] px-4 sm:px-[45px]">
        <div className="sh-carrusel__barra" aria-hidden="true">
          <span className="sh-carrusel__barra-relleno" />
        </div>
      </div>
      <ActivarCarrusel id="inmuebles" />
    </section>
  );
}
