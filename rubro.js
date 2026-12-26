/* ==========================================================================
   Página de cada rubro: el scroll lleva la llama de un área a otra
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
  const areas = pasos.map((p) => (p.dataset.area ? +p.dataset.area : -1));
  const llaves = $$("input", arma);
  let mundo = null, actual = -1;

  // Dónde se ve la escena: a la derecha del texto en pantallas anchas, arriba en el celular
  const vista = () => {
    const p = pasos[Math.max(0, actual)], intro = actual <= 0;
    if (innerWidth > 900) return { cx: 0.69, cy: 0.53, w: intro || p === arma ? 0.6 : 0.5, h: 0.84 };
    return intro ? { cx: 0.5, cy: 0.71, w: 1, h: 0.46 } : { cx: 0.5, cy: p === arma ? 0.23 : 0.26, w: 1, h: 0.36 };
  };
  const elegidas = () => llaves.filter((l) => l.checked).map((l) => +l.value);
  const aplicar = () => {
    if (!mundo) return;
    const p = pasos[actual];
    if (p === arma) { mundo.enfocar(-1); mundo.luces(elegidas()); return; }
    mundo.enfocar(areas[actual]);
    mundo.luces(areas.slice(1, actual + 1));
  };
  const revisar = () => {
    let n = 0;
    pasos.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.55) n = i; });
    if (n === actual) return;
    actual = n;
    viaje.classList.toggle("en-intro", n === 0);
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

  window.Mundo?.montar($(".viaje__escena"), { negocio: viaje.dataset.negocio, vista }).then((m) => { mundo = m; aplicar(); }).catch(() => viaje.classList.add("sin-3d"));
})();
