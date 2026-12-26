// Genera rubros/*.html y el bloque "Tu negocio" del index a partir de rubros.mjs
//   node herramientas/generar.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import RUBROS from "./rubros.mjs";

const raiz = new URL("../", import.meta.url);
const leer = (f) => readFileSync(new URL(f, raiz), "utf8");
const e = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const ico = (id, c = "") => `<svg class="ico${c}" aria-hidden="true"><use href="#${id}"/></svg>`;

/* ---------- Pantallas de ejemplo ---------- */
const chip = (t, c) => `<span class="chip${c ? ` chip--${c}` : ""}">${e(t)}</span>`;
const barra = (d) => `<div class="ui__barra">${e(d.titulo)}${d.nota ? `<span>${e(d.nota)}</span>` : ""}</div>`;
const marca = (s) => { const i = s.indexOf(":"); const c = s.slice(0, i); return ["hot", "ok", "on", "new", "no", ""].includes(c) && i >= 0 ? [c, s.slice(i + 1)] : ["", s]; };
const filas = (l) => `<ul class="ui-filas">${l.map(([a, b, c]) => `<li><span>${e(a)}</span>${chip(b, c)}</li>`).join("")}</ul>`;
const qr = () => {
  let o = "";
  const ojo = (x, y) => `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z" fill-rule="evenodd"/>`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
    if ((x * 7 + y * 13 + x * y * 3) % 5 < 2) o += `M${x} ${y}h1v1h-1z`;
  }
  return `<svg viewBox="0 0 21 21" fill="#1a1a1a">${ojo(0, 0)}${ojo(14, 0)}${ojo(0, 14)}<path d="${o}"/></svg>`;
};
const UI = {
  web: (d) => `<div class="ui__barra"><span>${e(d.barra)}</span></div><div class="ui-web"><div><strong>${e(d.titulo)}</strong><em>${e(d.boton)}</em></div><ul>${d.items.map(([a, b]) => `<li>${e(a)}<b>${e(b)}</b></li>`).join("")}</ul></div>`,
  agenda: (d) => `${barra(d)}<div class="ui__cuerpo ui-agenda"><b></b>${d.cols.map((c) => `<b>${e(c)}</b>`).join("")}${d.filas.map(([h, ...c]) => `<time>${h}</time>${c.map((x) => { const [k, t] = marca(x); return `<i class="${k}">${e(t)}</i>`; }).join("")}`).join("")}</div>`,
  chat: (d) => `<div class="ui-chat">${d.m.map(([k, t]) => `<p class="${k}">${e(t)}</p>`).join("")}<div><b>${e(d.r[0])}</b>${chip(d.r[1], "ok")}</div></div>`,
  ficha: (d) => `${barra(d)}<div class="ui__cuerpo">${filas(d.filas)}</div>`,
  cobro: (d) => `${barra(d)}<div class="ui__cuerpo ui-qr">${qr()}<ul class="ui-filas">${d.filas.map(([a, b]) => `<li><span>${e(a)}</span><span>${e(b)}</span></li>`).join("")}<li><b>Total</b><b>${e(d.total)}</b></li></ul></div>`,
  tablero: (d) => `${barra(d)}<div class="ui__cuerpo"><div class="ui-num">${d.num.map(([a, b]) => `<p><b>${e(a)}</b>${e(b)}</p>`).join("")}</div><div class="ui-barras">${d.barras.map((h) => `<i style="--h:${h}%"></i>`).join("")}</div></div>`,
  kanban: (d) => `${barra(d)}<div class="ui__cuerpo ui-kan">${d.cols.map(([t, l]) => `<div><strong>${e(t)}</strong>${l.map((x) => { const [k, s] = marca(x); return `<p class="${k}">${e(s)}</p>`; }).join("")}</div>`).join("")}</div>`,
  stock: (d) => `${barra(d)}<ul class="ui__cuerpo ui-stock">${d.filas.map(([a, b, w]) => `<li${w < 25 ? ' class="bajo"' : ""}><p><span>${e(a)}</span><b>${e(b)}</b></p><u style="--w:${w}%"></u></li>`).join("")}</ul>`,
  mapa: (d) => `${barra(d)}<div class="ui-mapa"><svg viewBox="0 0 400 128" fill="none"><path fill="#f0e8da" d="M0 0h400v128H0z"/><path stroke="#fff" stroke-width="11" d="M-5 34 410 66M-5 104 410 96M70-5 96 135M190-5 176 135M318-5 300 135"/><path stroke="#ee7308" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 9" d="M90 101 78 40 181 48 178 100 304 98 310 59"/><circle cx="90" cy="101" r="8" fill="#1a1a1a"/><circle cx="181" cy="48" r="8" fill="#4f8a57"/><circle class="ruta" r="10" fill="#ee7308" stroke="#fff" stroke-width="3"/></svg></div><div class="ui__cuerpo">${filas(d.filas)}</div>`,
};
const pantalla = ([k, d]) => `<div class="ui" aria-hidden="true">${UI[k](d)}</div>`;

/* ---------- Fachada con las seis piezas alrededor ---------- */
const NODOS = [[18, 17], [102, 17], [7, 45], [113, 45], [15, 74], [105, 74]];
const fachada = (r, base) => `<div class="fachada" aria-hidden="true">
            <svg class="fachada__hilos" viewBox="0 0 120 90">${NODOS.map(([x, y]) => `<g><path pathLength="1" d="M${x} ${y}Q${x < 60 ? 38 : 82} ${y} 60 50"/><path class="pulso" pathLength="1" d="M${x} ${y}Q${x < 60 ? 38 : 82} ${y} 60 50"/></g>`).join("")}</svg>
            <img src="${base}assets/fachadas/${r.id}.webp" alt="" width="1200" height="900" />
            ${NODOS.map(([x, y], i) => `<span class="nodo" style="left:${(x / 1.2).toFixed(1)}%;top:${(y / 0.9).toFixed(1)}%">${ico(`u-${r.modulos[i].ui[0]}`)}</span>`).join("")}
          </div>`;

/* ---------- Bloque del index ---------- */
const bloque = () => `    <!-- ================= TU NEGOCIO — una fachada por rubro (se genera con herramientas/generar.mjs) ================= -->
    <section class="section rub" id="rubros">
      <div class="container" data-rub>
        <div class="split-head">
          <h2 class="h2">Elige tu negocio. <span class="dim">Mira qué construimos.</span></h2>
          <p class="lead">Webs, sistemas a medida, campañas y agentes de IA. Cada pieza que sumas se conecta con las demás.</p>
        </div>
        <div class="rub__tabs" role="tablist" aria-label="Tipo de negocio">
${RUBROS.map((r, i) => `          <button class="rub__tab${i ? "" : " is-on"}" type="button" role="tab" id="rub-tab-${i}" data-negocio="${r.id}" aria-controls="rub-panel-${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ""}>${e(r.tab)}</button>`).join("\n")}
        </div>
        <div class="rub__grid">
          <div>
${RUBROS.map((r, i) => `            <article class="rub__panel" role="tabpanel" id="rub-panel-${i}" aria-labelledby="rub-tab-${i}"${i ? " hidden" : ""}>
              <h3>Lo que construimos para ${e(r.una)}</h3>
              <ul class="rub__mods">
${r.modulos.map((m) => `                <li><button class="rub__mod" type="button" aria-pressed="false" data-ico="u-${m.ui[0]}" data-desc="${e(m.d)}">${e(m.t)}</button></li>`).join("\n")}
              </ul>
              <p class="rub__desc">${e(r.modulos[0].d)}</p>
              <a class="btn btn--flame btn--lg" href="rubros/${r.id}.html">Recorrer ${e(r.tu)} ${ico("i-out", " arrow")}</a>
            </article>`).join("\n")}
          </div>
          ${fachada(RUBROS[0], "")}
        </div>
        <p class="rub__other">¿Tu negocio no está aquí? <a data-wa="Hola Lumen Labs, mi negocio no aparece en la página. Les cuento qué hacemos:" href="#contacto">Cuéntanos qué haces</a>.</p>
      </div>
    </section>
`;

/* ---------- Página de cada rubro ---------- */
const index = leer("index.html");
const sprite = index.match(/<svg width="0"[\s\S]*?<\/svg>\n(?=\s*<div class="intro")/)[0].trim();
const pie = index.match(/<footer[\s\S]*<\/footer>/)[0].replaceAll('href="#', 'href="../index.html#').replaceAll('src="assets', 'src="../assets');
const fuentes = index.match(/<link href="https:\/\/fonts.googleapis[^>]*>/)[0];

const pagina = (r) => {
  const Tu = r.tu[0].toUpperCase() + r.tu.slice(1);
  const wa = `Hola Lumen Labs, tengo ${r.una} y quiero ver qué podemos construir.`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Software para ${e(r.nombre.toLowerCase())} | Lumen Labs</title>
  <meta name="description" content="${e(r.sub)}" />
  <meta name="theme-color" content="#110c08" />
  <meta property="og:title" content="${e(Tu)}, con todo encendido. | Lumen Labs" />
  <meta property="og:description" content="${e(r.sub)}" />
  <meta property="og:url" content="https://lumenlabs.lat/rubros/${r.id}.html" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://lumenlabs.lat/assets/hero-2.jpg" />
  <link rel="canonical" href="https://lumenlabs.lat/rubros/${r.id}.html" />
  <link rel="icon" type="image/png" href="../assets/favicon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  ${fuentes}
  <link rel="stylesheet" href="../styles.css" />
</head>
<body>
  <a class="skip" href="#main">Saltar al contenido</a>
  ${sprite}
  <div class="grain" aria-hidden="true"></div>

  <header class="nav glass">
    <a class="nav__brand" href="../index.html" aria-label="Lumen Labs, inicio">
      <img src="../assets/isotipo.png" alt="" width="112" height="256" />
      <span>Lumen <b>Labs</b></span>
    </a>
    <nav class="nav__links" aria-label="Principal">
      <a href="../index.html#rubros">Otros rubros</a>
      <a href="../index.html#servicios">Servicios</a>
      <a href="../index.html#faq">Preguntas</a>
    </nav>
    <a class="btn btn--flame btn--sm" data-wa="${e(wa)}" href="../index.html#contacto">Hablemos ${ico("i-out", " arrow")}</a>
  </header>

  <main id="main">
    <section class="viaje en-intro" data-negocio="${r.id}" aria-label="Lo que podemos construir para ${e(r.una)}">
      <div class="viaje__escena">${fachada(r, "../")}</div>
      <div class="viaje__pasos">
        <div class="paso paso--intro"><div class="container"><div class="paso__caja">
          <h1>${e(Tu)}, <span class="serif-accent">con todo encendido.</span></h1>
          <p>${e(r.sub)}</p>
          <div class="btns">
            <a class="btn btn--flame btn--lg" href="#paso-1">Encender las luces ${ico("i-down")}</a>
          </div>
        </div></div></div>
${r.modulos.map((m, i) => `        <article class="paso" id="paso-${i + 1}"><div class="container"><div class="paso__caja paso__carta">
          <h2>${e(m.t)}</h2>
          <p>${e(m.d)}</p>
          ${pantalla(m.ui)}
        </div></div></article>`).join("\n")}
        <div class="paso" id="arma" data-arma><div class="container"><div class="paso__caja paso__carta">
          <h2>Arma tu sistema</h2>
          <p>Enciende solo lo que necesitas hoy. Lo demás se puede sumar después.</p>
          <ul class="arma">
${r.modulos.map((m, i) => `            <li><label><input type="checkbox" role="switch" value="${i}" checked /><span>${e(m.t)}</span></label></li>`).join("\n")}
          </ul>
          <a class="btn btn--flame btn--lg btn--block" data-pedir data-una="${e(r.una)}" href="../index.html#contacto">Pedir este sistema ${ico("i-out", " arrow")}</a>
          <p class="viaje__nota">Se abre WhatsApp con tu lista. Las pantallas del recorrido son ejemplos.</p>
        </div></div></div>
      </div>
    </section>

    <section class="section suma theme-light">
      <div class="container suma__grid">
        <div>
          <h2 class="h2">También se <span class="dim">puede sumar.</span></h2>
          <ul>
${r.suma.map((s) => `            <li>${e(s)}</li>`).join("\n")}
          </ul>
        </div>
        <div class="suma__uno">
          <h2>Empezaríamos por ${e(r.primero[0])}.</h2>
          <p>${e(r.primero[1])}</p>
          <p>Un flujo simple puede estar operando en 2 semanas. Una integración de varios sistemas toma entre 4 y 8.</p>
          <a class="btn btn--lg" href="https://lumenlabs.lat/formulario" target="_blank" rel="noopener">Pedir diagnóstico gratis ${ico("i-out", " arrow")}</a>
        </div>
      </div>
    </section>

    <section class="section otros">
      <div class="container">
        <h2 class="h2">Otros negocios <span class="dim">por recorrer.</span></h2>
        <ul>
${RUBROS.filter((o) => o !== r).map((o) => `          <li><a href="${o.id}.html"><img src="../assets/fachadas/${o.id}.webp" alt="" width="1200" height="900" loading="lazy" /><span>${e(o.nombre)}</span></a></li>`).join("\n")}
        </ul>
      </div>
    </section>

    <section class="cta cierre">
      <div class="container">
        <h2 class="h2">Enciende <span class="serif-accent">${e(r.tu)}.</span></h2>
        <p class="lead">Cuéntanos cómo trabajas hoy y te decimos por dónde empezar.</p>
        <div class="btns"><a class="btn btn--flame btn--lg" data-wa="${e(wa)}" href="../index.html#contacto">Escríbenos por WhatsApp ${ico("i-out", " arrow")}</a></div>
      </div>
    </section>
  </main>

  ${pie}

  <script src="../rubro.js"></script>
</body>
</html>
`;
};

const A = "    <!-- rubros:inicio -->\n", B = "    <!-- rubros:fin -->";
writeFileSync(new URL("index.html", raiz), index.slice(0, index.indexOf(A) + A.length) + bloque() + index.slice(index.indexOf(B)));
mkdirSync(new URL("rubros/", raiz), { recursive: true });
for (const r of RUBROS) writeFileSync(new URL(`rubros/${r.id}.html`, raiz), pagina(r));
console.log(`Listo: ${RUBROS.length} páginas y el bloque del index.`);
