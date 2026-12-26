/* ==========================================================================
   Lumen Labs — interacciones (GSAP, ScrollTrigger y Lenis)
   ========================================================================== */

const CONFIG = {
  // WhatsApp en formato internacional, sin "+" ni espacios.
  whatsapp: "59177229145",
  // Formulario de diagnóstico del sitio actual: guarda el lead y lleva a Calendly.
  // Si esta landing reemplaza al sitio, conservar la página /formulario en el hosting.
  calendly: "https://lumenlabs.lat/formulario",
  // Opcional: URL de un webhook para guardar cada lead del formulario en el CRM.
  leadWebhook: "",
};

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const HAS_GSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
const ANIMATE = HAS_GSAP && !REDUCED;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isMobile = () => innerWidth < 901;

const DEFAULT_WA_MSG = "Hola Lumen Labs, quiero conversar sobre automatizar mi negocio.";
const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg || DEFAULT_WA_MSG)}`;

$("#year").textContent = new Date().getFullYear();

/* ---------- Links ---------- */
$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-calendly]").forEach((a) => {
  a.href = CONFIG.calendly || waLink("Hola Lumen Labs, quiero agendar una llamada de 30 minutos.");
  a.target = "_blank"; a.rel = "noopener";
});

/* ==========================================================================
   Smooth scroll (Lenis) sincronizado con ScrollTrigger
   ========================================================================== */
let lenis = null;
if (ANIMATE) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}
// Anclas internas con scroll suave
$$('a[href^="#"]').forEach((a) => {
  if (a.hasAttribute("data-wa") || a.hasAttribute("data-calendly")) return;
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const el = id.length > 1 && $(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -10 });
    else el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
  });
});

/* ==========================================================================
   Micro-interacciones: vidrio especular, botones magnéticos, tilt
   ========================================================================== */
function initPointerFX() {
  if (matchMedia("(hover: none)").matches) return;
  $$("[data-glass], .glass").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    });
  });
  if (REDUCED) return;
  $$("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * 0.22}px`);
      el.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
    });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--mx", "0px"); el.style.setProperty("--my", "0px"); });
  });
  if (!HAS_GSAP) return;
  $$("[data-tilt]").forEach((card) => {
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
    gsap.set(card, { transformPerspective: 900 });
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--gx", `${px * 100}%`);
      card.style.setProperty("--gy", `${py * 100}%`);
      rx((0.5 - py) * 7);
      ry((px - 0.5) * 9);
    });
    card.addEventListener("pointerleave", () => { rx(0); ry(0); });
  });
}

/* ==========================================================================
   1. HERO — intro, la llama se enciende con el scroll, brasas y parallax
   ========================================================================== */
function initHero() {
  const hero = $(".hero");
  const media = $("[data-hero-media]");
  const imgs = { 1: $('.hero__img[data-state="1"]'), 2: $('.hero__img[data-state="2"]'), 3: $('.hero__img[data-state="3"]') };
  const heat = $(".hero__heat");
  const stageEl = $("[data-stage]");
  const stageBar = $(".stage-bar span");
  const canvas = $(".hero__embers");
  const ctx = canvas.getContext("2d");
  const STAGES = [[0, "Procesos manuales"], [0.36, "Primeros flujos"], [0.7, "Todo conectado"]];

  // Qué imágenes existen realmente (si falta una variante, la página igual funciona)
  const ok = { 1: false, 2: false, 3: false };
  const loaded = Promise.all(Object.entries(imgs).map(([k, img]) => new Promise((res) => {
    const done = (good) => { ok[k] = good; if (!good) img.remove(); res(); };
    if (img.complete) done(img.naturalWidth > 0);
    else { img.addEventListener("load", () => done(true), { once: true }); img.addEventListener("error", () => done(false), { once: true }); }
  })));

  let progress = 0;
  const setStage = (p) => {
    let label = STAGES[0][1];
    for (const [th, l] of STAGES) if (p >= th) label = l;
    if (stageEl.textContent !== label) stageEl.textContent = label;
    stageBar.style.transform = `scaleX(${lerp(0.08, 1, p).toFixed(3)})`;
  };

  /* --- Brasas (canvas ligero) --- */
  let W = 0, H = 0, dpr = 1;
  const embers = [];
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
  let last = performance.now(), visible = true;
  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (visible) {
      ctx.clearRect(0, 0, W, H);
      const fx = isMobile() ? W * 0.6 : W * 0.66, fy = isMobile() ? H * 0.2 : H * 0.36;
      const rate = lerp(6, 40, progress);
      if (Math.random() < rate * dt && embers.length < 80) {
        embers.push({ x: fx + (Math.random() - 0.5) * W * 0.08, y: fy + (Math.random() - 0.3) * H * 0.12, vx: (Math.random() - 0.5) * 20, vy: -(25 + Math.random() * 55), life: 0, max: 2 + Math.random() * 2, r: 0.6 + Math.random() * 1.8 });
      }
      ctx.globalCompositeOperation = "lighter";
      for (let i = embers.length - 1; i >= 0; i--) {
        const m = embers[i];
        m.life += dt;
        if (m.life > m.max) { embers.splice(i, 1); continue; }
        m.x += (m.vx + Math.sin(now / 500 + m.y * 0.02) * 12) * dt;
        m.y += m.vy * dt;
        const a = (1 - m.life / m.max) * lerp(0.4, 0.95, progress);
        ctx.fillStyle = `rgba(255,${(190 - progress * 70) | 0},${(90 - progress * 60) | 0},${a})`;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  };
  if (!REDUCED) requestAnimationFrame(tick);
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);

  if (!ANIMATE) {
    setStage(0.5);
    return { intro: (cb) => cb && cb() };
  }

  /* --- Parallax con el mouse --- */
  if (!matchMedia("(hover: none)").matches) {
    const layers = $$(".hero__img");
    const qx = layers.map((l) => gsap.quickTo(l, "x", { duration: 1.2, ease: "power3" }));
    const qy = layers.map((l) => gsap.quickTo(l, "y", { duration: 1.2, ease: "power3" }));
    hero.addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      qx.forEach((f) => f(nx * -26)); qy.forEach((f) => f(ny * -18));
    });
  }

  /* --- Timeline del scroll (pin): tenue → ámbar → intensa --- */
  // El pin se crea YA (antes que los ScrollTriggers de abajo) para que sus posiciones se calculen bien;
  // las transiciones de imagen se agregan cuando sabemos qué variantes cargaron.
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: () => `+=${innerHeight * 1.5}`,
      pin: true,
      scrub: 0.8,
      anticipatePin: 1,
      refreshPriority: 3,
      onUpdate: (st) => { progress = st.progress; setStage(st.progress); },
    },
  });
  tl.to(media, { scale: 1.08, duration: 1 }, 0);
  loaded.then(() => {
    const first = ok[1] ? imgs[1] : imgs[2];
    $$(".hero__img").forEach((i) => gsap.set(i, { opacity: i === first ? 1 : 0 }));
    // Si falta la variante tenue, simulamos el "apagado" con filtros
    if (!ok[1] && ok[2]) gsap.set(imgs[2], { filter: "brightness(.55) saturate(.55)" });
    if (ok[1] && ok[2]) tl.to(imgs[2], { opacity: 1, duration: 0.4 }, 0.08);
    else if (ok[2]) tl.to(imgs[2], { filter: "brightness(1) saturate(1)", duration: 0.45 }, 0.05);
    if (ok[3]) tl.to(imgs[3], { opacity: 1, duration: 0.4 }, 0.52);
    else if (ok[2]) tl.to(imgs[2], { filter: "brightness(1.15) saturate(1.35)", duration: 0.4 }, 0.52);
    tl.to(heat, { opacity: 0.9, duration: 0.6 }, 0.35);
    tl.to("[data-hero-title]", { yPercent: -18, opacity: 0.15, duration: 0.45 }, 0.6);
    tl.to(".hero__sub, .hero__ctas", { y: -40, opacity: 0, duration: 0.35 }, 0.62);
    tl.to(".hero__stats", { y: 30, opacity: 0, duration: 0.25 }, 0.78);
    ScrollTrigger.refresh();
  });

  /* --- Intro de entrada --- */
  return {
    intro(onDone) {
      const tl = gsap.timeline({ onComplete: onDone });
      tl.to(".intro img", { scale: 1.25, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.15 })
        .to(".intro", { opacity: 0, duration: 0.5, onComplete: () => $(".intro")?.remove() }, "-=0.15")
        .from(media, { scale: 1.18, duration: 1.8, ease: "expo.out", clearProps: "scale" }, "-=0.5")
        .from("[data-hero-title] .line > span", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "expo.out" }, "-=1.5")
        .from("[data-hero-in]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, "-=0.9")
        .from(".nav", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity" }, "-=0.9")
        .from(".hero__stats .stats, .hero__stage", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out" }, "-=0.7");
    },
  };
}

/* ==========================================================================
   Contadores
   ========================================================================== */
function countUp(el) {
  const end = parseFloat(el.dataset.count);
  if (isNaN(end)) return;
  const dec = parseInt(el.dataset.decimals || "0", 10);
  const out = $(".value", el);
  const fmt = (v) => v.toLocaleString("es-BO", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  if (!ANIMATE) { out.textContent = fmt(end); return; }
  const o = { v: 0 };
  gsap.to(o, { v: end, duration: 1.8, ease: "power3.out", onUpdate: () => (out.textContent = fmt(o.v)) });
}

/* ==========================================================================
   Texto que se ilumina palabra por palabra
   ========================================================================== */
function splitWords(root) {
  const walk = (node) => {
    [...node.childNodes].forEach((ch) => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(part);
          else { const s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.append(s); }
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1) walk(ch);
    });
  };
  walk(root);
  return $$(".w", root);
}
function initWords() {
  $$("[data-words]").forEach((root) => {
    const words = splitWords(root);
    if (!ANIMATE) { words.forEach((w) => w.classList.add("on")); return; }
    let lit = -1;
    ScrollTrigger.create({
      trigger: root, start: "top 80%", end: "bottom 45%",
      onUpdate: (st) => {
        const n = Math.round(st.progress * words.length);
        if (n === lit) return;
        lit = n;
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      },
    });
  });
}

/* ==========================================================================
   Revelados + parallax genérico
   ========================================================================== */
function initReveals() {
  if (!ANIMATE) return;
  gsap.set("[data-reveal]", { y: 24, opacity: 0 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power4.out", overwrite: true }),
  });
  $$("[data-speed]").forEach((el) => {
    const s = parseFloat(el.dataset.speed);
    gsap.fromTo(el, { yPercent: 0 }, { y: () => s * innerHeight * 0.6, ease: "none", scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

/* ==========================================================================
   3. HISTORIA — chat del agente que avanza con el scroll
   ========================================================================== */
function initStory() {
  const section = $(".story");
  const steps = $$(".step", section);
  const msgs = $$("[data-msg]", section).filter((m) => !m.classList.contains("typing"));
  const typing = $(".typing", section);
  let current = -1;

  const show = (step) => {
    if (step === current) return;
    current = step;
    steps.forEach((s, i) => s.classList.toggle("is-active", i === step - 1));
    steps[0].parentElement.style.setProperty("--paso", step);
    msgs.forEach((m) => {
      const on = +m.dataset.msg <= step;
      // Los ocultos no ocupan lugar: el chat queda "pegado" abajo como en WhatsApp
      m.style.display = on ? "" : "none";
      if (ANIMATE && on && m.dataset.shown !== "1") gsap.fromTo(m, { opacity: 0, y: 14, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" });
      m.dataset.shown = on ? "1" : "0";
    });
    if (typing) typing.style.display = step === 1 ? "" : "none";
  };

  if (!ANIMATE) { document.documentElement.classList.add("reduced"); show(4); steps.forEach((s) => s.classList.add("is-active")); return; }
  show(1);

  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    ScrollTrigger.create({
      trigger: section, start: "top top", end: () => `+=${innerHeight * 2}`,
      pin: true, scrub: true, refreshPriority: 1,
      onUpdate: (st) => show(Math.min(4, 1 + Math.floor(st.progress * 4))),
    });
  });
  mm.add("(max-width: 900px)", () => {
    // En móvil el celular y el paso activo quedan fijos juntos (position: sticky en el CSS)
    ScrollTrigger.create({
      trigger: $(".h2", section), start: "bottom top",
      endTrigger: $(".story__inner", section), end: "bottom bottom",
      onUpdate: (st) => show(Math.min(4, 1 + Math.floor(st.progress * 4.2))),
    });
  });
}

/* ==========================================================================
   Línea de tiempo: se fija en pantalla y avanza con el scroll
   ========================================================================== */
function initTimeline() {
  const root = $("[data-tl]");
  const tabs = $$(".tl__node", root), items = $$(".tl__item", root);
  const bar = $(".tl__line span", root);
  const fill = (v) => (bar.style.transform = `scaleX(${v})`);
  let step = -1, st = null;
  const show = (s) => {
    if (s === step) return;
    step = s;
    tabs.forEach((t, i) => {
      t.classList.toggle("is-on", i === s);
      t.classList.toggle("is-done", i < s);
      t.setAttribute("aria-selected", i === s);
      t.tabIndex = i === s ? 0 : -1;
    });
    items.forEach((it, i) => it.classList.toggle("is-on", i === s));
    if (!st) fill(s / 3);
  };
  // Tocar un paso lleva el scroll hasta ese punto (sin animación, solo cambia el paso)
  const go = (i) => {
    if (!st) return show(i);
    const y = st.start + ((i + 0.5) / 4) * (st.end - st.start);
    if (lenis) lenis.scrollTo(y);
    else scrollTo({ top: y, behavior: "smooth" });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => go(i));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = (i + d + 4) % 4;
      go(n);
      tabs[n].focus({ preventScroll: true });
    });
  });
  show(0);
  if (!ANIMATE) return;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) root.classList.add("is-live"); }, { threshold: 0.25 }).observe(root);
  st = ScrollTrigger.create({
    trigger: root, start: "center center", end: () => `+=${innerHeight * 2}`,
    pin: true, refreshPriority: 2, invalidateOnRefresh: true,
    onUpdate: (s) => {
      fill(Math.min(1, (s.progress * 4) / 3).toFixed(3));
      show(Math.min(3, Math.floor(s.progress * 4)));
    },
  });
}

/* ==========================================================================
   Un día en tu negocio: la luz sale del interruptor
   ========================================================================== */
function initDay() {
  const day = $("[data-day]");
  const sw = $(".switch", day), track = $(".switch__track", day);
  const off = $(".day__layer--off", day), on = $(".day__layer--on", day);
  sw.addEventListener("click", () => {
    const r = day.getBoundingClientRect(), t = track.getBoundingClientRect();
    day.style.setProperty("--sx", `${t.left + t.width / 2 - r.left}px`);
    day.style.setProperty("--sy", `${t.top + t.height / 2 - r.top}px`);
    const lit = day.classList.toggle("is-on");
    sw.setAttribute("aria-checked", lit);
    off.setAttribute("aria-hidden", lit);
    on.setAttribute("aria-hidden", !lit);
  });
}

/* ==========================================================================
   Tu rubro: pestañas
   ========================================================================== */
function initRubros() {
  const root = $("[data-rub]");
  if (!root) return;
  const tabs = $$(".rub__tab", root), panels = $$(".rub__panel", root), escena = $(".mundo", root), foto = $(".mundo__foto", root);
  let mundo = null, actual = 0, paso = -1, visible = false, pausa = 0;

  // Enciende un área; las anteriores del recorrido quedan encendidas
  const encender = (k) => {
    const mods = $$(".rub__mod", panels[actual]);
    paso = k;
    mods.forEach((m, i) => { m.classList.toggle("is-on", i === k); m.classList.toggle("is-lit", i <= k); m.setAttribute("aria-pressed", String(i === k)); });
    $(".rub__desc", panels[actual]).textContent = mods[k].dataset.desc;
    if (!mundo) return;
    mundo.enfocar(+mods[k].dataset.area, { acercar: false });
    mundo.luces(mods.slice(0, k + 1).map((m) => +m.dataset.area));
  };
  const show = (n) => {
    actual = n;
    tabs.forEach((t, i) => { t.classList.toggle("is-on", i === n); t.setAttribute("aria-selected", i === n); t.tabIndex = i === n ? 0 : -1; });
    panels.forEach((p, i) => (p.hidden = i !== n));
    const list = tabs[n].parentElement, t = tabs[n];
    if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: REDUCED ? "auto" : "smooth" });
    foto.src = `assets/mundo/${tabs[n].dataset.negocio}.webp`;
    mundo?.cambiar(tabs[n].dataset.negocio);
    encender(0);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { pausa = 0; show(i); });
    t.addEventListener("keydown", (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = (i + d + tabs.length) % tabs.length;
      show(n);
      tabs[n].focus({ preventScroll: true });
    });
  });
  panels.forEach((p) => $$(".rub__mod", p).forEach((m, i) => m.addEventListener("click", () => { pausa = performance.now() + 12000; encender(i); })));
  encender(0);

  // La librería 3D se descarga recién cuando la sección está cerca
  const cerca = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || !window.Mundo) return;
    cerca.disconnect();
    Mundo.montar(escena, { negocio: tabs[actual].dataset.negocio }).then((m) => {
      mundo = m;
      m.cambiar(tabs[actual].dataset.negocio);
      encender(Math.max(0, paso));
    }).catch(() => {});
  }, { rootMargin: "900px" });
  cerca.observe(escena);
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.35 }).observe(escena);
  if (!REDUCED) setInterval(() => {
    if (!visible || document.hidden || performance.now() < pausa) return;
    encender((paso + 1) % $$(".rub__mod", panels[actual]).length);
  }, 2800);
}

/* ==========================================================================
   De la servilleta a la pantalla: comparador que se arrastra
   ========================================================================== */
function initCmp() {
  const root = $("[data-cmp]");
  const range = $("input", root);
  const set = (v) => root.style.setProperty("--p", `${v}%`);
  range.addEventListener("input", () => { tween?.kill(); set(range.value); });
  let tween = null;
  set(range.value);
  if (!ANIMATE) return;
  const st = { v: 94 };
  range.value = st.v; set(st.v);
  tween = gsap.to(st, { v: 42, duration: 1.9, ease: "power3.inOut", scrollTrigger: { trigger: root, start: "top 62%", once: true }, onUpdate: () => { range.value = st.v; set(st.v.toFixed(2)); } });
}

function initStart() {
  const root = $("[data-start]");
  const picks = $$("input", root), list = $("ul", root), empty = $(".start__empty", root), send = $("[data-start-send]", root);
  const update = () => {
    picks.forEach((p) => {
      const li = $(`li[data-i="${p.value}"]`, list);
      if (p.checked && !li) {
        const n = document.createElement("li");
        n.dataset.i = p.value;
        n.textContent = p.dataset.fix;
        list.append(n);
      } else if (!p.checked && li) li.remove();
    });
    const chosen = picks.filter((p) => p.checked);
    empty.hidden = chosen.length > 0;
    send.hidden = chosen.length === 0;
    send.href = waLink(`Hola Lumen Labs, esto es lo que me pasa hoy:\n${chosen.map((p) => `- ${p.closest("label").textContent.trim()}`).join("\n")}\n\n¿Por dónde empezamos?`);
  };
  send.target = "_blank"; send.rel = "noopener";
  picks.forEach((p) => p.addEventListener("change", update));
  update();
}

/* ==========================================================================
   Formulario → WhatsApp (y opcionalmente un webhook propio)
   ========================================================================== */
function initForm() {
  const form = $(".form");
  const status = $(".form__status", form);
  const fields = $$("input, textarea", form);
  const MISSING = { nombre: "Escribe tu nombre.", whatsapp: "Escribe tu número de WhatsApp.", mensaje: "Cuéntanos en una frase qué te quita tiempo." };
  const check = (f) => {
    const err = $(`#e-${f.name}`);
    const blank = f.required && !f.value.trim();
    const text = blank ? MISSING[f.name] : f.validity.typeMismatch ? "Revisa el email: debe tener la forma nombre@dominio.com." : "";
    err.textContent = text;
    err.hidden = !text;
    f.setAttribute("aria-invalid", Boolean(text));
    return !text;
  };
  fields.forEach((f) => f.addEventListener("input", () => { if (f.getAttribute("aria-invalid") === "true") check(f); }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { status.textContent = ""; bad[0].focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    const msg = `Hola Lumen Labs, soy ${d.nombre}.\n\n${d.mensaje}\n${d.email ? `\nEmail: ${d.email}` : ""}\nWhatsApp: ${d.whatsapp}`;
    if (CONFIG.leadWebhook) {
      fetch(CONFIG.leadWebhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, origen: "landing", fecha: new Date().toISOString() }) }).catch(() => {});
    }
    const link = document.createElement("a");
    link.href = waLink(msg); link.target = "_blank"; link.rel = "noopener"; link.textContent = "Ábrelo aquí";
    status.replaceChildren("Tu mensaje está listo en WhatsApp y falta que lo envíes. ¿No se abrió? ", link, ".");
    window.open(link.href, "_blank", "noopener");
  });
}

/* ==========================================================================
   Arranque
   ========================================================================== */
initPointerFX();
const hero = initHero();
initWords();
initReveals();
initTimeline();
initStory();
initCmp();
initDay();
initRubros();
initStart();
initForm();

const runCounters = () => $$("[data-count]").forEach((el) => {
  if (!ANIMATE || el.closest(".hero")) return countUp(el);
  ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => countUp(el) });
});

if (ANIMATE) {
  // Los pins se calculan primero (refreshPriority) para que todo lo de abajo quede en su lugar
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  hero.intro(runCounters);
  addEventListener("load", () => ScrollTrigger.refresh());
} else {
  $(".intro")?.remove();
  runCounters();
}
