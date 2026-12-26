/* ==========================================================================
   Página de cada rubro: al bajar, cada pieza se conecta con el negocio
   ========================================================================== */
(() => {
  const WHATSAPP = "59177229145";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = (a, msg) => { a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`; a.target = "_blank"; a.rel = "noopener"; };
  const QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("#year").textContent = new Date().getFullYear();
  $$("[data-wa]").forEach((a) => wa(a, a.dataset.wa || "Hola Lumen Labs, quiero conversar sobre mi negocio."));
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const el = $(a.getAttribute("href"));
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: QUIETO ? "auto" : "smooth", block: el.classList.contains("paso") ? "end" : "start" });
  }));

  const viaje = $(".viaje"), pasos = $$(".paso", viaje), arma = $("[data-arma]"), pedir = $("[data-pedir]");
  const escena = $(".fachada", viaje), nodos = $$(".nodo", escena), hilos = $$("g", escena), foto = $("img", escena);
  const llaves = $$("input", arma);
  let actual = -1;

  // Cada pantalla de ejemplo entra por partes la primera vez que se ve
  if (!QUIETO) {
    viaje.classList.add("se-mueve");
    $$(".ui", viaje).forEach((ui) => $$("p, li, i, time, .ui-qr svg, .ui-chat > div, .ui-web > div", ui).forEach((x, i) => x.style.setProperty("--i", i)));
  }
  // Enciende las piezas indicadas y conecta la actual con el negocio
  const encender = (on, ahora) => {
    escena.style.setProperty("--luz", 0.35 + (0.65 * on.length) / nodos.length);
    [nodos, hilos].forEach((l) => l.forEach((n, i) => { n.classList.toggle("is-on", on.includes(i)); n.classList.toggle("is-now", i === ahora); }));
    if (ahora >= 0 && !QUIETO) foto.animate([{ scale: 1 }, { scale: 1.025, offset: 0.4 }, { scale: 1 }], { duration: 600, delay: 350, easing: "ease-in-out" });
  };
  const aplicar = () => {
    if (pasos[actual] === arma) return encender(llaves.filter((l) => l.checked).map((l) => +l.value), -1);
    encender(nodos.map((_, i) => i).filter((i) => i < actual), actual - 1);
  };
  const revisar = () => {
    let n = 0;
    pasos.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.55) n = i; });
    if (n === actual) return;
    actual = n;
    viaje.classList.toggle("en-intro", n === 0);
    pasos.slice(0, n + 1).forEach((p) => p.classList.add("is-vista"));
    aplicar();
  };
  const actualizarPedido = () => {
    const l = llaves.filter((x) => x.checked).map((x) => `- ${x.closest("label").textContent.trim()}`);
    wa(pedir, l.length ? `Hola Lumen Labs, tengo ${pedir.dataset.una} y quiero encender esto:\n${l.join("\n")}\n\n¿Por dónde empezamos?` : `Hola Lumen Labs, tengo ${pedir.dataset.una} y no sé por dónde empezar.`);
    if (pasos[actual] === arma) aplicar();
  };
  llaves.forEach((l) => l.addEventListener("change", actualizarPedido));
  actualizarPedido();
  revisar();
  addEventListener("scroll", revisar, { passive: true });
  addEventListener("resize", revisar);
})();
