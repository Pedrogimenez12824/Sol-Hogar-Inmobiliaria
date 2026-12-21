"use client";

import { useEffect, useRef } from "react";
import { valores } from "./datos";
import { iniciarAsiTrabajamos } from "./asi-trabajamos-motor";
import "./asi-trabajamos.css";

const dosCifras = (n: number) => String(n).padStart(2, "0");

// Bloque "Así trabajamos" con scrollytelling. Los textos salen de `valores` en datos.ts.
export function AsiTrabajamos() {
  const raiz = useRef<HTMLElement>(null);

  useEffect(() => iniciarAsiTrabajamos(raiz.current), []);

  return (
    <section ref={raiz} className="how-we-work" aria-labelledby="how-we-work-titulo">
      <div className="how-we-work__inner">
        <div className="how-we-work__aside">
          <div className="how-we-work__sticky">
            <h2 id="how-we-work-titulo" className="how-we-work__title">
              Así trabajamos
            </h2>
            <p className="how-we-work__intro">
              Un método de trabajo basado en la transparencia, la atención personal y el compromiso con cada cliente.
            </p>
            <div className="how-we-work__visual" aria-hidden="true">
              <p className="how-we-work__counter">
                Paso <span className="how-we-work__counter-num">01</span> de {dosCifras(valores.length)}
              </p>
              <div className="how-we-work__numbers">
                <div className="how-we-work__numbers-track">
                  {valores.map((v, i) => (
                    <span key={v.titulo}>{dosCifras(i + 1)}</span>
                  ))}
                </div>
              </div>
              <div className="how-we-work__captions">
                {valores.map((v) => (
                  <span key={v.titulo}>{v.titulo}</span>
                ))}
              </div>
              <div className="how-we-work__segments">
                {valores.map((v) => (
                  <span key={v.titulo} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="how-we-work__timeline">
          <span className="how-we-work__rail" aria-hidden="true">
            <span className="how-we-work__rail-fill" />
          </span>
          <ol className="how-we-work__steps">
            {valores.map((v, i) => (
              <li key={v.titulo} className="how-we-work__step">
                <span className="how-we-work__step-num">{dosCifras(i + 1)}</span>
                <h3 className="how-we-work__step-title">{v.titulo}</h3>
                <p className="how-we-work__step-text">{v.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
