// Carrusel lateral (inmuebles destacados). JavaScript nativo, sin librerías.
// El desplazamiento es el scroll horizontal del navegador con "scroll-snap" (en móvil se desliza
// con el dedo de forma nativa). Esto solo añade: flechas, arrastrar con el ratón, barra de
// progreso, contador y un pequeño efecto de profundidad en las fotos.

/**
 * @param {HTMLElement | null} raiz elemento con la clase .sh-carrusel
 * @returns {() => void} función para desmontar
 */
export function iniciarCarrusel(raiz) {
  if (!raiz || raiz.dataset.shListo === "1") return function () {};
  var pista = raiz.querySelector(".sh-carrusel__pista");
  if (!pista) return function () {};
  raiz.dataset.shListo = "1";
  raiz.classList.add("sh-carrusel--js");

  var slides = Array.prototype.slice.call(pista.children);
  var ant = raiz.querySelector("[data-sh-ant]");
  var sig = raiz.querySelector("[data-sh-sig]");
  var barra = raiz.querySelector(".sh-carrusel__barra-relleno");
  var actual = raiz.querySelector(".sh-carrusel__actual");
  var reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function salto() {
    var gap = parseFloat(window.getComputedStyle(pista).columnGap) || 0;
    return slides[0].getBoundingClientRect().width + gap;
  }
  function mover(dir) {
    pista.scrollBy({ left: dir * salto(), behavior: reducido ? "auto" : "smooth" });
  }
  function irAnterior() {
    mover(-1);
  }
  function irSiguiente() {
    mover(1);
  }
  if (ant) ant.addEventListener("click", irAnterior);
  if (sig) sig.addEventListener("click", irSiguiente);

  // ── Estado: barra, contador, flechas y profundidad ──
  var pendiente = false;
  function medir() {
    pendiente = false;
    var max = pista.scrollWidth - pista.clientWidth;
    if (pista.clientWidth === 0) return; // oculto
    var p = max > 0 ? pista.scrollLeft / max : 0;
    var visible = Math.min(1, pista.clientWidth / pista.scrollWidth);
    if (barra) {
      barra.style.width = (visible * 100).toFixed(2) + "%";
      barra.style.transform = "translate3d(" + ((p * (1 - visible) * 100) / visible).toFixed(2) + "%,0,0)";
    }
    if (ant) ant.disabled = pista.scrollLeft <= 2;
    if (sig) sig.disabled = pista.scrollLeft >= max - 2;

    var caja = pista.getBoundingClientRect();
    var inicio = caja.left + (parseFloat(window.getComputedStyle(pista).scrollPaddingLeft) || 0);
    var mejor = 0;
    var dist = Infinity;
    slides.forEach(function (s, i) {
      var r = s.getBoundingClientRect();
      var d = Math.abs(r.left - inicio);
      if (d < dist) {
        dist = d;
        mejor = i;
      }
      if (!reducido) {
        // -1 … 0 … 1 según lo lejos que está del centro: mueve la foto por dentro
        var x = (r.left + r.width / 2 - (caja.left + caja.width / 2)) / caja.width;
        x = x < -1.5 ? -1.5 : x > 1.5 ? 1.5 : x;
        s.style.setProperty("--sh-x", x.toFixed(3));
      }
    });
    if (max > 0 && pista.scrollLeft >= max - 2) mejor = slides.length - 1;
    if (actual) actual.textContent = String(mejor + 1).padStart(2, "0");
  }
  function alMover() {
    if (!pendiente) {
      pendiente = true;
      window.requestAnimationFrame(medir);
    }
  }
  pista.addEventListener("scroll", alMover, { passive: true });
  window.addEventListener("resize", alMover);
  window.addEventListener("hashchange", alMover);
  medir();

  // ── Arrastrar con el ratón (en móvil ya se desliza con el dedo) ──
  var arrastre = null;
  var arrastrado = false;
  function abajo(e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    arrastre = { x: e.clientX, izq: pista.scrollLeft, id: e.pointerId };
    arrastrado = false;
  }
  function moverPuntero(e) {
    if (!arrastre) return;
    var dx = e.clientX - arrastre.x;
    if (!arrastrado && Math.abs(dx) > 6) {
      arrastrado = true;
      pista.setPointerCapture(arrastre.id);
      raiz.classList.add("sh-carrusel--arrastrando");
    }
    if (arrastrado) pista.scrollLeft = arrastre.izq - dx;
  }
  function arriba() {
    if (!arrastre) return;
    arrastre = null;
    if (arrastrado) {
      raiz.classList.remove("sh-carrusel--arrastrando");
      // Encaja en la tarjeta más cercana
      var n = Math.round(pista.scrollLeft / salto());
      pista.scrollTo({ left: n * salto(), behavior: reducido ? "auto" : "smooth" });
    }
  }
  function clic(e) {
    if (arrastrado) {
      e.preventDefault();
      e.stopPropagation();
      arrastrado = false;
    }
  }
  pista.addEventListener("pointerdown", abajo);
  pista.addEventListener("pointermove", moverPuntero);
  pista.addEventListener("pointerup", arriba);
  pista.addEventListener("pointercancel", arriba);
  pista.addEventListener("click", clic, true);
  pista.addEventListener("dragstart", function (e) {
    e.preventDefault();
  });

  return function () {
    if (ant) ant.removeEventListener("click", irAnterior);
    if (sig) sig.removeEventListener("click", irSiguiente);
    pista.removeEventListener("scroll", alMover);
    window.removeEventListener("resize", alMover);
    window.removeEventListener("hashchange", alMover);
    pista.removeEventListener("pointerdown", abajo);
    pista.removeEventListener("pointermove", moverPuntero);
    pista.removeEventListener("pointerup", arriba);
    pista.removeEventListener("pointercancel", arriba);
    pista.removeEventListener("click", clic, true);
    raiz.classList.remove("sh-carrusel--js");
    delete raiz.dataset.shListo;
  };
}
