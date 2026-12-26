/* ==========================================================================
   Página de cada rubro
   ========================================================================== */
(() => {
  const WHATSAPP = "59177229145";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = (a, msg) => { a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`; a.target = "_blank"; a.rel = "noopener"; };
  const QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("#year").textContent = new Date().getFullYear();
  $$("[data-wa]").forEach((a) => wa(a, a.dataset.wa || "Hola Lumen Labs, quiero conversar sobre mi negocio."));

  // Enciende las piezas indicadas alrededor de una fachada
  const encender = (escena, on) => {
    const nodos = $$(".nodo", escena), hilos = $$("g", escena);
    escena.style.setProperty("--luz", on.length / nodos.length);
    [nodos, hilos].forEach((l) => l.forEach((n, i) => n.classList.toggle("is-on", on.includes(i))));
  };

  // Portada: las piezas se conectan una tras otra
  const portada = $(".port .fachada"), todas = [0, 1, 2, 3, 4, 5];
  if (QUIETO) encender(portada, todas);
  else {
    encender(portada, []);
    const conectar = () => todas.forEach((i) => setTimeout(() => encender(portada, todas.slice(0, i + 1)), 500 + i * 220));
    // Si el navegador preparó la página por adelantado, espera a que la persona la abra
    if (document.prerendering) document.addEventListener("prerenderingchange", conectar, { once: true });
    else conectar();
  }

  // Cada pantalla de ejemplo se arma por partes la primera vez que se ve
  if (!QUIETO && "IntersectionObserver" in window) {
    document.documentElement.classList.add("se-mueve");
    $$(".ui").forEach((ui) => $$("p, li, i, time, .ui-qr svg, .ui-chat > div, .ui-web > div", ui).forEach((x, i) => x.style.setProperty("--i", i)));
    const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-vista"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -22% 0px" });
    $$("[data-ve]").forEach((x) => io.observe(x));
  }

  // Arma tu sistema: los interruptores encienden la fachada y escriben el mensaje
  const arma = $("[data-arma]"), pedir = $("[data-pedir]"), llaves = $$("input", arma);
  const actualizar = () => {
    const on = llaves.filter((l) => l.checked);
    encender($(".fachada", arma), on.map((l) => +l.value));
    const lista = on.map((l) => `- ${l.closest("label").textContent.trim()}`).join("\n");
    wa(pedir, on.length ? `Hola Lumen Labs, tengo ${pedir.dataset.una} y quiero encender esto:\n${lista}\n\n¿Por dónde empezamos?` : `Hola Lumen Labs, tengo ${pedir.dataset.una} y no sé por dónde empezar.`);
  };
  llaves.forEach((l) => l.addEventListener("change", actualizar));
  actualizar();
})();
