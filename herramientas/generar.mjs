// Genera rubros/*.html y el bloque "Tu negocio" del index a partir de rubros.mjs y detalle.mjs
//   node herramientas/generar.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import RUBROS from "./rubros.mjs";
import DETALLE from "./detalle.mjs";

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
// El tamaño que se declara en móvil es menor al real: 640 px alcanzan aun en pantallas nítidas
const MEDIDAS = "(max-width: 560px) 210px, (max-width: 900px) 420px, 600px";
const fachada = (r, base, carga = 'loading="lazy"') => `<div class="fachada" aria-hidden="true">
            <svg class="fachada__hilos" viewBox="0 0 120 90">${NODOS.map(([x, y]) => `<g><path pathLength="1" d="M${x} ${y}Q${x < 60 ? 38 : 82} ${y} 60 50"/></g>`).join("")}</svg>
            <img src="${base}assets/fachadas/${r.id}.webp" srcset="${base}assets/fachadas/${r.id}-640.webp 640w, ${base}assets/fachadas/${r.id}.webp 1200w" sizes="${MEDIDAS}" alt="" width="1200" height="900" ${carga} decoding="async" />
            ${NODOS.map(([x, y], i) => `<span class="nodo" style="left:${(x / 1.2).toFixed(1)}%;top:${(y / 0.9).toFixed(1)}%">${ico(`u-${r.modulos[i].ui[0]}`)}<b>${e(DETALLE[r.id].mods[i][0])}</b></span>`).join("")}
          </div>`;
const preguntas = (l) => `<div class="faq__lista">
${l.map(([p, r]) => `          <details class="faq__item">
            <summary>${e(p)}<span aria-hidden="true"></span></summary>
            <p>${e(r)}</p>
          </details>`).join("\n")}
        </div>`;

/* ---------- Bloque del index ---------- */
const bloque = () => `    <!-- ================= TU NEGOCIO — una fachada por rubro (se genera con herramientas/generar.mjs) ================= -->
    <section class="section rub" id="rubros">
      <div class="container" data-rub>
        <h2 class="h2">¿Cuál es tu negocio?</h2>
        <p class="lead">Cada rubro tiene sus propios problemas. Mira cómo resolvemos los del tuyo.</p>
        <div class="rub__tabs" role="tablist" aria-label="Tipo de negocio">
${RUBROS.map((r, i) => `          <button class="rub__tab${i ? "" : " is-on"}" type="button" role="tab" id="rub-tab-${i}" data-negocio="${r.id}" data-iconos="${r.modulos.map((m) => m.ui[0]).join("|")}" data-nombres="${e(DETALLE[r.id].mods.map((m) => m[0]).join("|"))}" aria-controls="rub-panel-${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ""}>${e(r.tab)}</button>`).join("\n")}
        </div>
        ${fachada(RUBROS[0], "")}
${RUBROS.map((r, i) => `        <div class="rub__panel" role="tabpanel" id="rub-panel-${i}" aria-labelledby="rub-tab-${i}"${i ? " hidden" : ""}>
          <p>${e(DETALLE[r.id].gancho)}</p>
          <a class="btn btn--flame btn--lg" href="rubros/${r.id}.html">Soluciones para ${e(r.tu)} ${ico("i-out", " arrow")}</a>
        </div>`).join("\n")}
        <p class="rub__other">¿No está el tuyo? <a data-wa="Hola Lumen Labs, mi negocio no aparece en la página. Les cuento qué hacemos:" href="#contacto">Cuéntanos qué haces</a></p>
      </div>
    </section>
`;

/* ---------- Página de cada rubro ---------- */
const index = leer("index.html");
const sprite = index.match(/<svg width="0"[\s\S]*?<\/svg>\n(?=\s*<div class="intro")/)[0].trim();
const pie = index.match(/<footer[\s\S]*<\/footer>/)[0].replaceAll('href="#', 'href="../index.html#').replaceAll('src="assets', 'src="../assets');

const pagina = (r) => {
  const d = DETALLE[r.id];
  const wa = `Hola Lumen Labs, tengo ${r.una} y quiero ver qué podemos construir.`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Software para ${e(r.nombre.toLowerCase())} | Lumen Labs</title>
  <meta name="description" content="${e(d.lead)}" />
  <meta name="theme-color" content="#110c08" />
  <meta property="og:title" content="${e(d.h1)}" />
  <meta property="og:description" content="${e(d.lead)}" />
  <meta property="og:url" content="https://lumenlabs.lat/rubros/${r.id}.html" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://lumenlabs.lat/assets/hero-2.jpg" />
  <link rel="canonical" href="https://lumenlabs.lat/rubros/${r.id}.html" />
  <link rel="icon" type="image/png" href="../assets/favicon.png" />
  <link rel="stylesheet" href="../styles.css" />
  <link rel="preload" as="font" type="font/woff2" href="../assets/fuentes/outfit.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="../assets/fuentes/inter.woff2" crossorigin />
  <script defer src="../rubro.js"></script>
  <script type="speculationrules">{"prerender":[{"where":{"href_matches":"/*rubros/*"},"eagerness":"moderate"}]}</script>
</head>
<body>
  <a class="skip" href="#main">Saltar al contenido</a>
  ${sprite}
  <div class="grain" aria-hidden="true"></div>

  <header class="nav glass">
    <a class="nav__brand" href="../index.html" aria-label="Lumen Labs, inicio">
      <img src="../assets/isotipo.webp" alt="" width="112" height="256" />
      <span>Lumen <b>Labs</b></span>
    </a>
    <nav class="nav__links" aria-label="Principal">
      <a href="#soluciones">Soluciones</a>
      <a href="#beneficios">Beneficios</a>
      <a href="#empezar">Cómo empezar</a>
      <a href="#preguntas">Preguntas</a>
    </nav>
    <a class="btn btn--flame btn--sm" data-wa="${e(wa)}" href="../index.html#contacto">Hablemos ${ico("i-out", " arrow")}</a>
  </header>

  <main id="main">
    <section class="port">
      <div class="container port__grid">
        <div>
          <h1>${e(d.h1)}</h1>
          <p class="lead">${e(d.lead)}</p>
          <div class="btns">
            <a class="btn btn--flame btn--lg" data-wa="${e(wa)}" href="../index.html#contacto">Hablemos de ${e(r.tu)} ${ico("i-out", " arrow")}</a>
            <a class="btn btn--glass btn--lg glass" href="#soluciones">Ver soluciones ${ico("i-down")}</a>
          </div>
        </div>
        ${fachada(r, "../", 'fetchpriority="high"')}
      </div>
    </section>

    <section class="section hoy theme-light">
      <div class="container">
        <h2 class="h2">¿Te pasa esto <span class="dim">en ${e(r.tu)}?</span></h2>
        <ul class="hoy__lista">
${d.hoy.map(([a, b]) => `          <li data-ve><h3>${e(a)}</h3><p>${ico("i-check")}<span>${e(b)}</span></p></li>`).join("\n")}
        </ul>
      </div>
    </section>

    <section class="section piezas" id="soluciones">
      <div class="container">
        <h2 class="h2">Así ayudamos <span class="dim">a ${e(r.tu)}.</span></h2>
        <nav class="piezas__ir" aria-label="Soluciones">
${r.modulos.map((m, i) => `          <a href="#pieza-${i + 1}">${ico(`u-${m.ui[0]}`)}${e(d.mods[i][0])}</a>`).join("\n")}
        </nav>
${r.modulos.map((m, i) => `        <article class="pieza" id="pieza-${i + 1}" data-ve>
          <div class="pieza__texto">
            <h3>${e(m.t)}</h3>
            <p class="pieza__gana">${e(d.mods[i][2])}</p>
            <p>${e(m.d)}</p>
            <ul class="lista">
${d.mods[i][1].map((x) => `              <li>${ico("i-check")}${e(x)}</li>`).join("\n")}
            </ul>
          </div>
          <div class="pieza__vista">${pantalla(m.ui)}</div>
        </article>`).join("\n")}
        <p class="piezas__nota">Las pantallas son ejemplos. La tuya se diseña con tus pasos y tus nombres.</p>
        <div class="extra">
          <h3>También podemos sumar</h3>
          <ul>
${r.suma.map((s) => `            <li>${e(s)}</li>`).join("\n")}
          </ul>
        </div>
      </div>
    </section>

    <section class="section benef theme-light" id="beneficios">
      <div class="container">
        <h2 class="h2">Lo que cambia <span class="dim">para cada persona.</span></h2>
        <div class="benef__grid">
${[["Para ti", d.benef.ti], ["Para tu equipo", d.benef.equipo], [d.benef.clientes, d.benef.cliente]].map(([t, l]) => `          <div>
            <h3>${e(t)}</h3>
            <ul class="lista">
${l.map((x) => `              <li>${ico("i-check")}${e(x)}</li>`).join("\n")}
            </ul>
          </div>`).join("\n")}
        </div>
      </div>
    </section>

    <section class="section camino">
      <div class="container">
        <h2 class="h2">${e(d.camino.titulo)}.</h2>
        <ol data-ve>
${d.camino.pasos.map(([t, x], i) => `          <li style="--i:${i}"><span aria-hidden="true">${i + 1}</span><h3>${e(t)}</h3><p>${e(x)}</p></li>`).join("\n")}
        </ol>
      </div>
    </section>

    <section class="section arma-sec" id="arma" data-arma>
      <div class="container arma-sec__grid">
        <div>
          <h2 class="h2">Arma tu sistema.</h2>
          <p class="lead">Enciende lo que necesitas hoy. Lo demás se suma después.</p>
          <ul class="arma">
${r.modulos.map((m, i) => `            <li><label><input type="checkbox" role="switch" value="${i}" checked /><span>${e(m.t)}</span></label></li>`).join("\n")}
          </ul>
          <a class="btn btn--flame btn--lg" data-pedir data-una="${e(r.una)}" href="../index.html#contacto">Pedir este sistema ${ico("i-out", " arrow")}</a>
        </div>
        ${fachada(r, "../")}
      </div>
    </section>

    <section class="section empezar theme-light" id="empezar">
      <div class="container empezar__grid">
        <div>
          <h2 class="h2">Empezaríamos por <span class="dim">${e(r.primero[0])}.</span></h2>
          <p class="lead">${e(r.primero[1])}</p>
          <a class="btn btn--dark btn--lg" href="https://lumenlabs.lat/formulario" target="_blank" rel="noopener">Pedir diagnóstico gratis ${ico("i-out", " arrow")}</a>
        </div>
        <ol>
          <li><h3>Diagnóstico</h3><p>Conversamos 30 minutos, sin costo, para entender cómo trabajas.</p></li>
          <li><h3>Propuesta</h3><p>Recibes qué se construye, en qué orden y en cuánto tiempo.</p></li>
          <li><h3>Construcción</h3><p>Un flujo simple puede estar operando en 2 semanas. Una integración de varios sistemas toma entre 4 y 8.</p></li>
          <li><h3>Acompañamiento</h3><p>Monitoreamos las primeras semanas y respondemos cualquier incidencia en menos de 24 horas.</p></li>
        </ol>
      </div>
    </section>

    <section class="section faq theme-light" id="preguntas">
      <div class="container">
        <h2 class="h2">Preguntas frecuentes</h2>
        ${preguntas(d.faq)}
        <p class="faq__mas">¿Tienes otra duda? <a class="link" data-wa="${e(`Hola Lumen Labs, tengo ${r.una} y una pregunta:`)}" href="../index.html#contacto">Escríbenos por WhatsApp</a></p>
      </div>
    </section>

    <section class="section otros">
      <div class="container">
        <h2 class="h2">Otros negocios</h2>
        <ul>
${RUBROS.filter((o) => o !== r).map((o) => `          <li><a href="${o.id}.html"><img src="../assets/fachadas/${o.id}-640.webp" alt="" width="640" height="480" loading="lazy" decoding="async" /><span>${e(o.nombre)}</span></a></li>`).join("\n")}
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

</body>
</html>
`;
};

const A = "    <!-- rubros:inicio -->\n", B = "    <!-- rubros:fin -->";
writeFileSync(new URL("index.html", raiz), index.slice(0, index.indexOf(A) + A.length) + bloque() + index.slice(index.indexOf(B)));
mkdirSync(new URL("rubros/", raiz), { recursive: true });
for (const r of RUBROS) writeFileSync(new URL(`rubros/${r.id}.html`, raiz), pagina(r));
console.log(`Listo: ${RUBROS.length} páginas y el bloque del index.`);
