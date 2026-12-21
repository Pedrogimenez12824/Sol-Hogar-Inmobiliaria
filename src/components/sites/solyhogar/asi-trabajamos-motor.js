// Motor del bloque "Así trabajamos" (scrollytelling). JavaScript nativo, sin librerías.
// - IntersectionObserver: qué paso está activo y cuándo aparece cada paso (móvil).
// - scroll + requestAnimationFrame: barra de progreso según el scroll real dentro del bloque.
// Solo escribe clases y variables CSS (--hww-progress, --hww-index); las animaciones son CSS
// con transform y opacity.

// ───── Ajustes de sensibilidad ─────
// Altura de la pantalla (0 = arriba, 1 = abajo) por la que tiene que pasar un paso para activarse.
// Más bajo (0.4) = se activa antes; más alto (0.65) = hay que bajar más.
const HWW_ANCLA = 0.55;
// Cuándo "entra" cada paso en móvil: -12 % = cuando ya lleva un poco dentro de la pantalla.
const HWW_MARGEN_REVEAL = "0px 0px -12% 0px";

/**
 * Arranca el bloque. Devuelve una función que lo desmonta.
 * @param {HTMLElement | null} raiz elemento con la clase .how-we-work
 * @returns {() => void}
 */
export function iniciarAsiTrabajamos(raiz) {
  if (!raiz || raiz.dataset.hwwListo === "1") return function () {};
  raiz.dataset.hwwListo = "1";

  var pasos = Array.prototype.slice.call(raiz.querySelectorAll(".how-we-work__step"));
  var lista = raiz.querySelector(".how-we-work__steps");
  var contador = raiz.querySelector(".how-we-work__counter-num");
  var titulos = Array.prototype.slice.call(raiz.querySelectorAll(".how-we-work__captions > span"));
  var segmentos = Array.prototype.slice.call(raiz.querySelectorAll(".how-we-work__segments > span"));
  var reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sin animaciones (o navegador muy antiguo): el bloque se queda estático y legible.
  if (reducido || !("IntersectionObserver" in window) || !lista || pasos.length === 0) {
    raiz.classList.add("how-we-work--static");
    return function () {
      raiz.classList.remove("how-we-work--static");
      delete raiz.dataset.hwwListo;
    };
  }

  raiz.classList.add("how-we-work--js");

  // ── Paso activo ──
  var activo = -1;
  function activar(i) {
    if (i === activo) return;
    activo = i;
    for (var k = 0; k < pasos.length; k++) {
      pasos[k].classList.toggle("is-active", k === i);
      pasos[k].classList.toggle("is-past", k < i);
      if (titulos[k]) titulos[k].classList.toggle("is-active", k === i);
      if (segmentos[k]) segmentos[k].classList.toggle("is-done", k <= i);
    }
    raiz.style.setProperty("--hww-index", String(i));
    if (contador) contador.textContent = String(i + 1).padStart(2, "0");
  }
  activar(0);

  // Una "línea" invisible a la altura HWW_ANCLA: el paso que la cruza es el activo.
  var arriba = Math.round(HWW_ANCLA * 100);
  var obsActivo = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) activar(pasos.indexOf(e.target));
      });
    },
    { rootMargin: "-" + arriba + "% 0px -" + (100 - arriba) + "% 0px", threshold: 0 },
  );

  // ── Aparición suave de cada paso (se usa en móvil; en escritorio no cambia nada) ──
  var obsReveal = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          obsReveal.unobserve(e.target);
        }
      });
    },
    { rootMargin: HWW_MARGEN_REVEAL, threshold: 0 },
  );

  pasos.forEach(function (p) {
    obsActivo.observe(p);
    obsReveal.observe(p);
  });

  // ── Barra de progreso: un cálculo por fotograma como máximo ──
  var pendiente = false;
  function medir() {
    pendiente = false;
    var r = lista.getBoundingClientRect();
    if (r.height === 0) return; // bloque oculto
    // El recorrido termina en el centro del último paso: la barra se llena justo cuando se activa.
    var ultimo = pasos[pasos.length - 1];
    var recorrido = r.height - ultimo.offsetHeight / 2;
    var p = (window.innerHeight * HWW_ANCLA - r.top) / recorrido;
    p = p < 0 ? 0 : p > 1 ? 1 : p;
    raiz.style.setProperty("--hww-progress", p.toFixed(4));
  }
  function alMover() {
    if (!pendiente) {
      pendiente = true;
      window.requestAnimationFrame(medir);
    }
  }
  window.addEventListener("scroll", alMover, { passive: true });
  window.addEventListener("resize", alMover);
  window.addEventListener("hashchange", alMover);
  medir();

  return function () {
    obsActivo.disconnect();
    obsReveal.disconnect();
    window.removeEventListener("scroll", alMover);
    window.removeEventListener("resize", alMover);
    window.removeEventListener("hashchange", alMover);
    raiz.classList.remove("how-we-work--js");
    pasos.forEach(function (p) {
      p.classList.remove("is-active", "is-past", "is-visible");
    });
    delete raiz.dataset.hwwListo;
  };
}
