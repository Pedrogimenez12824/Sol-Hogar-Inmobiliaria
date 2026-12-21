// Pequeñas animaciones al hacer scroll para toda la web (mismo estilo que "Así trabajamos").
// JavaScript nativo: IntersectionObserver + scroll con requestAnimationFrame.
//  - .sh-reveal          → aparece suave (sube y se ve) al entrar en pantalla.
//                          style="--sh-i: 2" lo retrasa para que vayan en cascada.
//  - [data-sh-parallax]  → se desplaza un poco más lento que el scroll (fotos, logo).
// Si el usuario tiene las animaciones desactivadas no se hace nada y todo se ve normal.

// ───── Ajustes ─────
// Cuándo aparece un elemento: -8 % = cuando ya ha entrado un poco en la pantalla.
const SH_MARGEN_REVEAL = "0px 0px -8% 0px";

/**
 * @returns {() => void} función para desmontar
 */
export function iniciarAnimaciones() {
  var raiz = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    return function () {};
  }
  raiz.classList.add("sh-anim");

  var obs = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }
      });
    },
    { rootMargin: SH_MARGEN_REVEAL, threshold: 0 },
  );
  document.querySelectorAll(".sh-reveal:not(.is-visible)").forEach(function (el) {
    obs.observe(el);
  });

  // Parallax: solo se calcula para los elementos que están en pantalla
  var capas = Array.prototype.slice.call(document.querySelectorAll("[data-sh-parallax]"));
  var enPantalla = new Set();
  var obsPar = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) enPantalla.add(e.target);
      else enPantalla.delete(e.target);
    });
    alMover();
  });
  capas.forEach(function (c) {
    obsPar.observe(c);
  });

  var pendiente = false;
  function medir() {
    pendiente = false;
    var alto = window.innerHeight;
    enPantalla.forEach(function (el) {
      var r = el.getBoundingClientRect();
      // -1 (abajo de la pantalla) … 0 (centrado) … 1 (arriba)
      var p = (alto / 2 - (r.top + r.height / 2)) / alto;
      p = p < -1 ? -1 : p > 1 ? 1 : p;
      el.style.setProperty("--sh-par", p.toFixed(3));
    });
  }
  function alMover() {
    if (!pendiente) {
      pendiente = true;
      window.requestAnimationFrame(medir);
    }
  }
  window.addEventListener("scroll", alMover, { passive: true });
  window.addEventListener("resize", alMover);

  return function () {
    obs.disconnect();
    obsPar.disconnect();
    window.removeEventListener("scroll", alMover);
    window.removeEventListener("resize", alMover);
  };
}
