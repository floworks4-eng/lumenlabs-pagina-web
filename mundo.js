/* ==========================================================================
   Lumen Labs — maquetas 3D de cada negocio
   La llama recorre las áreas y las enciende. Todo se dibuja con código:
   no hay modelos que descargar, solo la librería three.js cuando hace falta.
   ========================================================================== */
(() => {
  const LIB = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";
  const QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lib = null;
  const cargar = () => lib || (lib = import(LIB));

  // Seis áreas: tres columnas y dos filas. La cuarta (adelante a la izquierda) puede dar a la calle.
  const CELDAS = [[-3.4, -2], [0, -2], [3.4, -2], [-3.4, 2], [0, 2], [3.4, 2]];
  const FOV = 26, TAN = Math.tan((FOV / 2) * (Math.PI / 180));
  const suave = (t) => 1 - Math.pow(1 - t, 3);

  /* ---------- Dibujos de las pantallas ---------- */
  function dibujar(tipo, texto) {
    const c = document.createElement("canvas");
    c.width = 320; c.height = 200;
    const x = c.getContext("2d");
    const r = (a, b, w, h, col, rad = 8) => { x.fillStyle = col; x.beginPath(); x.roundRect(a, b, w, h, rad); x.fill(); };
    const N = "#ee7308", S = "#e6d8c0", D = "#3a2a1c", V = "#3f8f5b";
    r(0, 0, 320, 200, "#fff6e6", 0);
    if (tipo === "agenda") {
      r(16, 14, 110, 14, D);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) r(16 + i * 59, 42 + j * 37, 52, 30, (i * 3 + j * 5) % 4 === 0 ? N : (i + j) % 3 === 0 ? "#ffc56b" : S);
    } else if (tipo === "barras") {
      [60, 86, 72, 110, 96, 134, 150].forEach((h, i) => r(20 + i * 41, 184 - h, 30, h, i === 6 ? N : "#ffc56b", 6));
    } else if (tipo === "lista") {
      for (let i = 0; i < 5; i++) { r(16, 18 + i * 36, 20, 20, i < 3 ? V : S, 10); r(48, 22 + i * 36, 150 - i * 12, 12, D); r(246, 20 + i * 36, 56, 16, i === 3 ? N : S); }
    } else if (tipo === "tickets") {
      for (let i = 0; i < 4; i++) { r(12 + i * 76, 16, 68, 168, i === 0 ? "#ffd38a" : "#fff"); r(12 + i * 76, 16, 68, 26, i === 0 ? N : D); for (let j = 0; j < 4; j++) r(22 + i * 76, 56 + j * 28, 48 - ((i + j) % 3) * 9, 10, "#b9a58a"); }
    } else if (tipo === "qr") {
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if ((i * 7 + j * 11 + i * j) % 3 !== 1 || (i < 3 && j < 3)) r(82 + i * 18, 20 + j * 18, 16, 16, D, 2);
    } else if (tipo === "mapa") {
      x.strokeStyle = S; x.lineWidth = 14; x.beginPath(); x.moveTo(0, 60); x.lineTo(320, 90); x.moveTo(90, 0); x.lineTo(130, 200); x.moveTo(230, 0); x.lineTo(210, 200); x.stroke();
      x.strokeStyle = N; x.lineWidth = 8; x.setLineDash([16, 10]); x.beginPath(); x.moveTo(40, 170); x.lineTo(118, 140); x.lineTo(110, 72); x.lineTo(222, 82); x.lineTo(286, 34); x.stroke();
      x.fillStyle = V; x.beginPath(); x.arc(286, 34, 14, 0, 7); x.fill();
    } else if (tipo === "chat") {
      r(18, 18, 170, 36, S, 16); r(120, 66, 182, 36, "#8fd0a5", 16); r(18, 114, 200, 36, S, 16); r(186, 160, 116, 28, "#8fd0a5", 14);
    } else if (tipo === "web") {
      r(0, 0, 320, 26, D, 0); r(16, 44, 140, 18, D); r(16, 72, 110, 10, "#b9a58a"); r(16, 104, 84, 26, N, 13); r(176, 44, 128, 86, "#ffc56b"); for (let i = 0; i < 3; i++) r(16 + i * 98, 148, 90, 40, S);
    } else if (tipo === "cartel") {
      const g = x.createLinearGradient(0, 0, 320, 200); g.addColorStop(0, "#ffd200"); g.addColorStop(0.6, "#f7930b"); g.addColorStop(1, "#d9390c");
      x.fillStyle = g; x.fillRect(0, 0, 320, 200);
      x.fillStyle = "#1d1003"; x.font = "500 46px Outfit, sans-serif"; x.textBaseline = "middle";
      const l = (texto || "Abierto").split("|"); l.forEach((t, i) => x.fillText(t, 24, 100 + (i - (l.length - 1) / 2) * 52));
    }
    return c;
  }

  /* ---------- Piezas ---------- */
  function crearKit(T) {
    const geos = new Map(), basura = [];
    const guardar = (o) => { basura.push(o); return o; };
    const geoCaja = (w, h, d) => {
      const k = [w, h, d].map((n) => n.toFixed(2)).join();
      if (geos.has(k)) return geos.get(k);
      const m = Math.min(w, h, d);
      let g;
      if (m < 0.09) { g = new T.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); }
      else {
        const b = Math.min(0.05, m * 0.2), W = w / 2 - b, D = d / 2 - b, q = Math.min(0.08, W * 0.5, D * 0.5);
        const s = new T.Shape();
        s.moveTo(-W + q, -D); s.lineTo(W - q, -D); s.quadraticCurveTo(W, -D, W, -D + q); s.lineTo(W, D - q); s.quadraticCurveTo(W, D, W - q, D); s.lineTo(-W + q, D); s.quadraticCurveTo(-W, D, -W, D - q); s.lineTo(-W, -D + q); s.quadraticCurveTo(-W, -D, -W + q, -D);
        g = new T.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 3 });
        g.rotateX(-Math.PI / 2); g.translate(0, b, 0);
      }
      geos.set(k, guardar(g));
      return g;
    };
    const mats = new Map();
    const mat = (c, o) => {
      const k = c + JSON.stringify(o || "");
      if (!mats.has(k)) mats.set(k, guardar(new T.MeshStandardMaterial({ color: c, roughness: 0.78, ...o })));
      return mats.get(k);
    };
    const poner = (g, geo, m, x, y, z, ry = 0) => {
      const o = new T.Mesh(geo, m);
      o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true;
      g.add(o);
      return o;
    };
    const cil = (r1, r2, h, n = 20) => { const k = `c${r1},${r2},${h},${n}`; if (!geos.has(k)) { const g = new T.CylinderGeometry(r1, r2, h, n); g.translate(0, h / 2, 0); geos.set(k, guardar(g)); } return geos.get(k); };
    const esf = (r) => { const k = `e${r}`; if (!geos.has(k)) geos.set(k, guardar(new T.SphereGeometry(r, 18, 14))); return geos.get(k); };

    return {
      T, basura, guardar, geoCaja, mat, poner, cil, esf,
      // Cada área recibe un ayudante con sus coordenadas locales
      area(g, brillos, frente) {
        const caja = (w, h, d, c, x, y, z, ry) => poner(g, geoCaja(w, h, d), mat(c), x, y, z, ry);
        const tubo = (r1, r2, h, c, x, y, z) => poner(g, cil(r1, r2, h), mat(c), x, y, z);
        const bola = (r, c, x, y, z) => poner(g, esf(r), mat(c), x, y, z);
        const luz = (w, h, d, c, x, y, z, max = 2) => {
          const m = guardar(new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0 }));
          brillos.push({ m, max });
          const o = poner(g, geoCaja(w, h, d), m, x, y, z); o.castShadow = false; return o;
        };
        // Pantalla que se enciende con el área
        const pantalla = (w, h, tipo, x, y, z, ry = 0, texto) => {
          const t = guardar(new T.CanvasTexture(dibujar(tipo, texto)));
          t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
          const m = guardar(new T.MeshStandardMaterial({ color: "#2b2019", map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.02, roughness: 0.4 }));
          brillos.push({ m, max: 0.85 });
          const k = new T.Group(); k.position.set(x, y, z); k.rotation.y = ry; g.add(k);
          // En la fila de adelante no hay muro: la pantalla va sobre un pie
          if (frente && z === -1.5) poner(k, geoCaja(0.1, y, 0.1), mat("#1c1410", { roughness: 0.4 }), 0, -y, -0.06);
          poner(k, geoCaja(w + 0.1, h + 0.1, 0.09), mat("#1c1410", { roughness: 0.4 }), 0, -0.05, -0.05);
          const p = new T.Mesh(guardar(new T.PlaneGeometry(w, h)), m); p.position.set(0, h / 2, 0.006); k.add(p);
          return k;
        };
        const persona = (x, z, c, y = 0) => {
          tubo(0.12, 0.2, 0.52, c, x, y, z);
          bola(0.145, ["#e0ac83", "#c98f66", "#a86f4b"][Math.abs(Math.round(x * 7 + z * 5)) % 3], x, y + 0.66, z);
        };
        const silla = (x, z, ry = 0, c = "#b5532a") => { const k = new T.Group(); k.position.set(x, 0, z); k.rotation.y = ry; g.add(k); poner(k, geoCaja(0.42, 0.1, 0.42), mat(c), 0, 0.3, 0); poner(k, geoCaja(0.42, 0.45, 0.1), mat(c), 0, 0.36, -0.17); poner(k, cil(0.05, 0.12, 0.3), mat("#2a1e16"), 0, 0, 0); };
        const mesa = (w, d, x, z, c = "#8a5a34") => { caja(w, 0.1, d, c, x, 0.62, z); caja(0.1, 0.62, d * 0.8, "#4b3323", x - w / 2 + 0.15, 0, z); caja(0.1, 0.62, d * 0.8, "#4b3323", x + w / 2 - 0.15, 0, z); };
        const planta = (x, z, e = 1) => { tubo(0.17 * e, 0.12 * e, 0.28 * e, "#e8dcc8", x, 0, z); [[0, 0.52, 0, 0.23], [0.13, 0.42, 0.06, 0.16], [-0.12, 0.44, 0.05, 0.17], [0.02, 0.72, -0.03, 0.16]].forEach(([a, b, c, r]) => bola(+(r * e).toFixed(2), "#4f7a4d", x + a * e, b * e, z + c * e)); };
        const estante = (x, z, w, colores, pisos = 3) => {
          caja(0.07, pisos * 0.56 + 0.1, 0.5, "#5a4030", x - w / 2, 0, z); caja(0.07, pisos * 0.56 + 0.1, 0.5, "#5a4030", x + w / 2, 0, z);
          for (let p = 0; p < pisos; p++) {
            caja(w, 0.06, 0.5, "#7a563b", x, 0.1 + p * 0.56, z);
            const n = Math.floor(w / 0.42);
            for (let i = 0; i < n; i++) if ((i * 3 + p * 2) % 5 !== 4) caja(0.34, 0.24 + ((i + p) % 3) * 0.06, 0.34, colores[(i + p) % colores.length], x - w / 2 + 0.27 + i * 0.42, 0.16 + p * 0.56, z);
          }
        };
        const mostrador = (w, x, z, c = "#c8672c") => { caja(w, 0.78, 0.55, c, x, 0, z); caja(w + 0.12, 0.08, 0.66, "#f2e7d4", x, 0.78, z); };
        const lampara = (x, z, y = 2) => { tubo(0.012, 0.012, 0.6, "#2a1e16", x, y + 0.16, z); luz(0.32, 0.14, 0.32, "#ffcf7a", x, y, z, 3); };
        const calle = () => { caja(3.25, 0.05, 3.5, "#3b3531", 0, 0, 0); for (let i = 0; i < 3; i++) caja(0.5, 0.02, 0.08, "#f2e7d4", -1.05 + i * 1.05, 0.05, 1.15); };
        return { g, caja, tubo, bola, luz, pantalla, persona, silla, mesa, planta, estante, mostrador, lampara, calle };
      },
    };
  }

  /* ---------- Áreas ---------- */
  const A = {
    recepcion: (k, tipo = "agenda") => { k.mostrador(1.9, -0.2, 0.15); k.pantalla(0.62, 0.4, tipo, -0.55, 0.88, 0.1, 0.35); k.persona(-0.1, -0.55, "#f2e7d4"); k.persona(0.55, 1.05, "#d9713a"); k.pantalla(1.25, 0.78, tipo, 0, 1.2, -1.5); k.planta(1.2, -1.1); },
    consulta: (k) => { k.caja(0.62, 0.34, 0.62, "#e8dcc8", 0, 0, 0.1); k.caja(0.6, 0.14, 1.25, "#d9713a", 0, 0.36, 0.25); k.caja(0.6, 0.7, 0.16, "#d9713a", 0, 0.42, -0.42); k.persona(0, 0.15, "#7ea6a0", 0.32); k.persona(-0.75, 0, "#ffffff"); k.tubo(0.04, 0.04, 1.75, "#cbbda6", 0.75, 0, -0.5); k.caja(0.75, 0.06, 0.08, "#cbbda6", 0.42, 1.7, -0.5); k.luz(0.32, 0.1, 0.32, "#fff1c9", 0.1, 1.58, -0.45, 3); k.caja(1.1, 0.8, 0.45, "#f2e7d4", -0.75, 0, -1.4); k.pantalla(0.8, 0.5, "lista", 0.75, 1.15, -1.5); },
    espera: (k, tipo = "lista") => { [-0.9, 0, 0.9].forEach((x) => k.silla(x, -0.95)); k.persona(-0.9, -0.88, "#5d7f9c", 0.26); k.persona(0.9, -0.88, "#c9a961", 0.26); k.caja(0.9, 0.3, 0.55, "#8a5a34", 0, 0, 0.35); k.caja(0.3, 0.04, 0.22, "#fff6e6", 0.1, 0.3, 0.35); k.pantalla(1.3, 0.8, tipo, 0, 1.2, -1.5); k.planta(1.2, 0.7); },
    caja: (k, tipo = "qr") => { k.mostrador(1.6, 0, 0, "#9c4a22"); k.pantalla(0.5, 0.36, "lista", -0.4, 0.88, 0.02, 0.3); k.pantalla(0.32, 0.36, tipo, 0.45, 0.88, 0.1, 0.45); k.persona(0, -0.65, "#f2e7d4"); k.persona(0.5, 0.95, "#5d7f9c"); k.lampara(0, 0, 1.8); k.planta(-1.2, 1); },
    oficina: (k, tipo = "barras") => { k.mesa(1.7, 0.75, 0, 0.2); k.pantalla(0.7, 0.45, tipo, -0.25, 0.74, 0.15, 0.3); k.silla(0, -0.5, 0, "#2f5d5a"); k.persona(0, -0.45, "#2f5d5a", 0.26); k.pantalla(1.6, 0.95, tipo, 0, 1.1, -1.5); k.planta(1.25, -0.9, 1.15); k.tubo(0.07, 0.06, 0.14, "#f2e7d4", 0.6, 0.72, 0.3); },
    cartel: (k, texto) => { k.calle(); k.tubo(0.07, 0.07, 1.2, "#2a1e16", -0.75, 0, -0.45); k.tubo(0.07, 0.07, 1.2, "#2a1e16", 0.75, 0, -0.45); k.pantalla(2.3, 1.4, "cartel", 0, 1.15, -0.4, 0.25, texto); k.persona(0.4, 0.6, "#5d7f9c"); k.persona(0.85, 0.45, "#d9713a"); k.caja(0.14, 0.2, 0.03, "#fff6e6", 0.4, 0.42, 0.82); },
    mesas: (k) => { [[-0.75, -0.5], [0.75, 0.55]].forEach(([x, z], i) => { k.tubo(0.52, 0.52, 0.07, "#8a5a34", x, 0.62, z); k.tubo(0.06, 0.24, 0.62, "#2a1e16", x, 0, z); k.silla(x - 0.62, z, Math.PI / 2); k.silla(x + 0.62, z, -Math.PI / 2); k.persona(x - 0.6, z, i ? "#7ea6a0" : "#d9713a", 0.26); if (i) k.persona(x + 0.6, z, "#c9a961", 0.26); k.pantalla(0.24, 0.28, "qr", x + 0.05, 0.72, z + 0.05, 0.7); k.tubo(0.13, 0.13, 0.03, "#fff6e6", x - 0.25, 0.69, z + 0.1); }); k.lampara(-0.75, -0.5, 1.75); k.lampara(0.75, 0.55, 1.75); k.planta(1.15, -1.2, 1.2); },
    cocina: (k) => { k.caja(2.6, 0.8, 0.6, "#8f8a84", 0, 0, -1.25); k.caja(2.7, 0.07, 0.68, "#d8d2c8", 0, 0.8, -1.25); [-0.8, -0.2].forEach((x) => { k.luz(0.36, 0.04, 0.36, "#ff7a2a", x, 0.87, -1.25, 3.5); k.tubo(0.17, 0.15, 0.22, "#5c5650", x, 0.91, -1.25); }); k.caja(1.3, 0.4, 0.55, "#a19b93", -0.5, 1.9, -1.35); k.pantalla(1, 0.62, "tickets", 0.75, 1.15, -1.5); k.caja(1.7, 0.78, 0.6, "#b8b1a7", 0, 0, 0.55); [-0.5, 0, 0.5].forEach((x) => { k.tubo(0.17, 0.12, 0.04, "#fff6e6", x, 0.78, 0.55); k.bola(0.09, x ? "#4f7a4d" : "#d9713a", x, 0.86, 0.55); }); k.persona(-0.35, -0.5, "#ffffff"); k.tubo(0.13, 0.11, 0.2, "#ffffff", -0.35, 0.76, -0.5); k.persona(0.55, -0.35, "#ffffff"); k.tubo(0.13, 0.11, 0.2, "#ffffff", 0.55, 0.76, -0.35); },
    almacen: (k, tipo = "lista") => { k.estante(-0.35, -1.3, 2.2, ["#c9925a", "#d9713a", "#e8d3ab", "#7ea6a0"]); k.caja(0.6, 0.5, 0.5, "#c9925a", 0.95, 0, 0.6); k.caja(0.45, 0.4, 0.42, "#e8d3ab", 0.92, 0.5, 0.6); k.caja(0.5, 0.42, 0.5, "#d9713a", 0.3, 0, 0.95); k.persona(-0.45, 0.15, "#c9a961"); k.pantalla(0.34, 0.26, tipo, -0.28, 0.42, 0.42, 0.4); k.lampara(0, 0.2, 2); },
    moto: (k) => { k.calle(); const n = "#241a14"; [-0.55, 0.55].forEach((x) => { const r = k.tubo(0.25, 0.25, 0.12, n, x, 0.25, 0.3); r.geometry = r.geometry.clone(); r.geometry.translate(0, -0.06, 0); r.rotation.x = Math.PI / 2; }); k.caja(0.95, 0.16, 0.3, "#d9390c", 0, 0.32, 0.3); k.caja(0.5, 0.14, 0.28, n, -0.15, 0.52, 0.3); k.caja(0.14, 0.62, 0.28, "#d9390c", 0.48, 0.36, 0.3); k.luz(0.1, 0.12, 0.16, "#fff1c9", 0.58, 0.8, 0.3, 4); k.caja(0.5, 0.48, 0.46, "#f7930b", -0.55, 0.66, 0.3); k.persona(0, 0.3, "#2f5d5a", 0.55); k.pantalla(1.35, 0.85, "mapa", 0, 0.95, -1.2, 0.15); k.tubo(0.06, 0.06, 0.9, n, 0, 0, -1.25); },
    camion: (k) => { k.calle(); const n = "#1c1410"; k.caja(1.75, 1.15, 0.95, "#f2e7d4", -0.4, 0.3, 0.1); k.caja(0.65, 0.85, 0.9, "#d9713a", 0.9, 0.3, 0.1); k.caja(0.08, 0.36, 0.7, "#5d7f9c", 1.22, 0.7, 0.1); k.luz(0.06, 0.12, 0.18, "#fff1c9", 1.24, 0.42, 0.42, 4); k.luz(0.06, 0.12, 0.18, "#fff1c9", 1.24, 0.42, -0.2, 4); k.pantalla(1.1, 0.6, "mapa", -0.4, 0.6, 0.62); [-0.95, 0.15, 0.95].forEach((x) => { const r = k.tubo(0.22, 0.22, 0.14, n, x, 0.24, 0.55); r.geometry = r.geometry.clone(); r.geometry.translate(0, -0.07, 0); r.rotation.x = Math.PI / 2; }); k.persona(1.2, 1.05, "#c9a961"); },
    percheros: (k, tipo = "web") => { k.calle(); [[-0.7, -0.9], [0.7, -0.9]].forEach(([x, z], i) => { k.caja(1.15, 0.06, 0.06, "#cbbda6", x, 1.15, z); k.tubo(0.03, 0.03, 1.15, "#cbbda6", x - 0.52, 0, z); k.tubo(0.03, 0.03, 1.15, "#cbbda6", x + 0.52, 0, z); ["#d9713a", "#f2e7d4", "#5d7f9c", "#c9a961", "#7ea6a0"].forEach((c, j) => k.caja(0.09, 0.62, 0.42, i ? c : ["#c9a961", "#d9390c", "#f2e7d4", "#2f5d5a", "#d9713a"][j], x - 0.38 + j * 0.19, 0.5, z)); }); k.pantalla(1.25, 0.8, tipo, 0, 1.35, -1.1, 0.12); k.persona(0.1, 0.35, "#d9713a"); k.persona(0.85, 0.6, "#5d7f9c"); },
    empaque: (k, tipo = "tickets") => { k.mesa(2, 0.85, 0, 0); [["#c9925a", -0.6], ["#e8d3ab", 0.05], ["#c9925a", 0.62]].forEach(([c, x], i) => { k.caja(0.44, 0.3, 0.4, c, x, 0.72, 0); k.caja(0.09, 0.31, 0.41, i === 1 ? "#d9713a" : "#f2e7d4", x, 0.72, 0); }); k.persona(-0.3, -0.7, "#7ea6a0"); k.persona(0.6, -0.7, "#d9713a"); k.pantalla(1.35, 0.8, tipo, 0, 1.2, -1.5); k.caja(0.6, 0.5, 0.55, "#c9925a", -0.9, 0, 1.05); k.caja(0.5, 0.4, 0.45, "#e8d3ab", -0.25, 0, 1.15); },
    maquetas: (k) => { [[-0.8, -0.35, "#f2e7d4", 0.9], [0.1, -0.35, "#d9713a", 1.5], [0.9, 0.35, "#c9a961", 0.7]].forEach(([x, z, c, h]) => { k.caja(0.68, 0.55, 0.68, "#5a4030", x, 0, z); k.caja(0.42, h * 0.75, 0.42, c, x, 0.55, z); for (let i = 0; i < Math.floor(h * 2.4); i++) { k.luz(0.08, 0.09, 0.02, "#ffd36b", x - 0.09, 0.67 + i * 0.25, z + 0.215, 2.5); k.luz(0.08, 0.09, 0.02, "#ffd36b", x + 0.09, 0.67 + i * 0.25, z + 0.215, 2.5); } }); k.persona(-0.2, 0.75, "#5d7f9c"); k.persona(0.25, 0.95, "#f2e7d4"); k.pantalla(1.4, 0.85, "web", 0, 1.35, -1.5); },
    casa: (k, texto) => { k.caja(3.25, 0.05, 3.5, "#4d6b43", 0, 0, 0); k.caja(0.7, 0.03, 1.6, "#cbbda6", -0.3, 0.05, 0.9); k.caja(1.7, 1.1, 1.2, "#f2e7d4", -0.3, 0.05, -0.65); const t = k.caja(1.9, 0.75, 1.4, "#b5532a", -0.3, 1.15, -0.65); t.geometry = t.geometry.clone(); const p = t.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.35) p.setX(i, p.getX(i) * 0.12); t.geometry.computeVertexNormals(); k.caja(0.36, 0.7, 0.05, "#5a4030", -0.3, 0.05, -0.04); k.luz(0.32, 0.32, 0.03, "#ffd36b", -0.85, 0.5, -0.05, 2.5); k.luz(0.32, 0.32, 0.03, "#ffd36b", 0.25, 0.5, -0.05, 2.5); k.tubo(0.04, 0.04, 0.8, "#2a1e16", 1, 0, 0.7); k.pantalla(0.95, 0.6, "cartel", 1, 0.75, 0.74, 0.35, texto); k.planta(-1.25, 0.5, 1.2); k.planta(0.95, -0.8, 1.6); },
    aula: (k) => { k.pantalla(1.9, 0.95, "web", 0, 1.05, -1.5); k.persona(-1.05, -0.95, "#d9713a"); [[-0.75, 0], [0.25, 0], [-0.75, 1], [0.25, 1], [1.15, 0.5]].forEach(([x, z], i) => { k.caja(0.62, 0.06, 0.36, "#c9925a", x, 0.5, z - 0.3); k.tubo(0.04, 0.1, 0.5, "#2a1e16", x, 0, z - 0.3); k.persona(x, z + 0.12, ["#5d7f9c", "#c9a961", "#7ea6a0", "#f2e7d4", "#b5532a"][i], 0.05); }); },
    reunion: (k, tipo = "web") => { k.tubo(0.75, 0.75, 0.08, "#8a5a34", 0, 0.62, 0.2); k.tubo(0.08, 0.36, 0.62, "#2a1e16", 0, 0, 0.2); [[-0.95, 0.2, 1], [0.95, 0.2, -1], [0, -0.7, 0]].forEach(([x, z, s], i) => { k.silla(x, z, (s * Math.PI) / 2, "#2f5d5a"); k.persona(x, z, ["#d9713a", "#5d7f9c", "#f2e7d4"][i], 0.26); }); k.caja(0.3, 0.02, 0.4, "#fff6e6", -0.2, 0.7, 0.3); k.caja(0.3, 0.02, 0.4, "#fff6e6", 0.25, 0.7, 0.15); k.pantalla(1.5, 0.9, tipo, 0, 1.15, -1.5); k.lampara(0, 0.2, 1.95); },
    archivo: (k, tipo = "lista") => { [-1, -0.35, 0.3].forEach((x, i) => { k.caja(0.58, 1.5, 0.52, ["#7ea6a0", "#c9925a", "#7ea6a0"][i], x, 0, -1.3); for (let j = 0; j < 4; j++) k.caja(0.24, 0.04, 0.05, "#f2e7d4", x, 0.24 + j * 0.36, -1.03); }); k.mesa(1.2, 0.65, 0.25, 0.4); k.pantalla(0.62, 0.42, tipo, 0.15, 0.74, 0.35, 0.35); k.persona(0.2, -0.3, "#d9713a"); k.pantalla(0.62, 0.5, tipo, 1.05, 1.2, -1.5); k.planta(-1.15, 0.9); },
  };

  const NEGOCIOS = {
    clinicas: { letrero: "Clínica", piso: "#d9cdb9", areas: [(k) => A.recepcion(k), (k) => A.consulta(k), (k) => A.espera(k), (k) => A.cartel(k, "Tu mejor|sonrisa"), (k) => A.caja(k), (k) => A.oficina(k)] },
    restaurantes: { letrero: "Restaurante", piso: "#a8744a", areas: [(k) => A.mesas(k), (k) => A.cocina(k), (k) => A.almacen(k), (k) => A.moto(k), (k) => A.caja(k), (k) => A.recepcion(k)] },
    tiendas: { letrero: "Tienda", piso: "#cdb692", areas: [(k) => A.empaque(k), (k) => A.almacen(k), (k) => A.oficina(k), (k) => A.percheros(k), (k) => A.caja(k, "lista"), (k) => A.espera(k, "chat")] },
    distribuidoras: { letrero: "Distribuidora", piso: "#aaa197", areas: [(k) => A.oficina(k, "chat"), (k) => A.almacen(k), (k) => A.empaque(k), (k) => A.camion(k), (k) => A.caja(k, "lista"), (k) => A.reunion(k, "web")] },
    inmobiliarias: { letrero: "Inmobiliaria", piso: "#c3a37b", areas: [(k) => A.maquetas(k), (k) => A.recepcion(k, "lista"), (k) => A.archivo(k), (k) => A.casa(k, "En venta"), (k) => A.caja(k, "lista"), (k) => A.reunion(k, "agenda")] },
    institutos: { letrero: "Instituto", piso: "#cbb893", areas: [(k) => A.recepcion(k, "web"), (k) => A.aula(k), (k) => A.oficina(k, "agenda"), (k) => A.cartel(k, "Inscríbete|hoy"), (k) => A.caja(k), (k) => A.espera(k, "chat")] },
    servicios: { letrero: "Estudio", piso: "#b08a62", areas: [(k) => A.recepcion(k, "lista"), (k) => A.reunion(k, "web"), (k) => A.archivo(k), (k) => A.cartel(k, "Tu portal|en línea"), (k) => A.oficina(k, "agenda"), (k) => A.oficina(k, "barras")] },
  };

  /* ---------- Construcción de un negocio ---------- */
  function construir(kit, id) {
    const { T, mat, geoCaja, poner, guardar } = kit;
    const n = NEGOCIOS[id];
    const mundo = new T.Group();
    poner(mundo, geoCaja(11, 0.5, 8.3), mat("#2a1d14"), 0, -0.56, 0);
    poner(mundo, geoCaja(11.3, 0.16, 8.6), mat("#17100b"), 0, -0.7, 0);
    const muro = (w, h, d, x, z) => poner(mundo, geoCaja(w, h, d), mat("#e6d9c3"), x, -0.06, z);
    muro(10.4, 2.55, 0.16, 0, -3.85);
    muro(0.16, 2.55, 3.75, -5.2, -1.95);
    [-1.7, 1.7].forEach((x) => { muro(0.12, 0.95, 3.1, x, -2.2); if (x > 0) muro(0.12, 0.95, 3.1, x, 2.2); });
    // Letrero sobre el muro del fondo
    const c = document.createElement("canvas"); c.width = 1024; c.height = 170;
    const x = c.getContext("2d"); x.font = "500 128px Outfit, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffc24a"; x.fillText(n.letrero, 512, 90);
    const tx = guardar(new T.CanvasTexture(c)); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4;
    const letrero = new T.Mesh(guardar(new T.PlaneGeometry(6, 1)), guardar(new T.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false })));
    letrero.position.set(0, 3.1, -3.8); mundo.add(letrero);
    // Línea de luz que une las áreas por el pasillo
    const cable = guardar(new T.MeshStandardMaterial({ color: "#5a3212", emissive: "#ff9a1f", emissiveIntensity: 0.15 }));
    const tira = poner(mundo, geoCaja(9.6, 0.03, 0.05), cable, 0, -0.04, 0); tira.castShadow = false;
    const areas = CELDAS.map(([cx, cz], i) => {
      const g = new T.Group(); g.position.set(cx, 0, cz); mundo.add(g);
      const brillos = [];
      const piso = guardar(new T.MeshStandardMaterial({ color: n.piso, roughness: 0.85 }));
      const suelo = poner(g, geoCaja(3.25, 0.08, 3.5), piso, 0, -0.08, 0); suelo.castShadow = false;
      const cosas = new T.Group(); g.add(cosas);
      n.areas[i](kit.area(cosas, brillos, cz > 0));
      const rama = guardar(new T.MeshStandardMaterial({ color: "#5a3212", emissive: "#ff9a1f", emissiveIntensity: 0.1 }));
      const r = poner(mundo, geoCaja(0.05, 0.03, 0.55), rama, cx, -0.035, cz < 0 ? -0.28 : 0.28); r.castShadow = false;
      brillos.push({ m: rama, max: 3 });
      const luz = new T.PointLight("#ffb45e", 0, 5.2, 1.5); luz.position.set(0.3, 1.9, 0.5); g.add(luz);
      return { g, cosas, brillos, luz, nivel: 0, meta: 0, pos: new T.Vector3(cx, 0, cz) };
    });
    return { mundo, areas, cable, nacer: 0 };
  }

  function crearLlama(T) {
    const g = new T.Group();
    const s = new T.Shape();
    s.moveTo(0, -0.42); s.bezierCurveTo(-0.34, -0.36, -0.42, -0.06, -0.26, 0.16); s.bezierCurveTo(-0.14, 0.34, 0.04, 0.44, 0.04, 0.74); s.bezierCurveTo(0.24, 0.56, 0.26, 0.34, 0.18, 0.16); s.bezierCurveTo(0.24, 0.18, 0.3, 0.26, 0.31, 0.34); s.bezierCurveTo(0.46, 0.06, 0.38, -0.34, 0, -0.42);
    const geo = new T.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 14 });
    geo.translate(0, 0, -0.04);
    const p = geo.attributes.position, col = new Float32Array(p.count * 3), a = new T.Color("#ff6a00"), b = new T.Color("#ffd84a"), t = new T.Color();
    for (let i = 0; i < p.count; i++) { t.copy(a).lerp(b, Math.min(1, Math.max(0, (p.getX(i) + p.getY(i) + 0.5) / 1.2))); col.set([t.r, t.g, t.b], i * 3); }
    geo.setAttribute("color", new T.BufferAttribute(col, 3));
    g.add(new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false })));
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const x = c.getContext("2d"), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,170,60,.75)"); r.addColorStop(0.35, "rgba(255,120,20,.25)"); r.addColorStop(1, "rgba(255,90,0,0)"); x.fillStyle = r; x.fillRect(0, 0, 128, 128);
    const halo = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); halo.scale.setScalar(3.4); g.add(halo);
    const luz = new T.PointLight("#ff9a35", 14, 7, 1.7); g.add(luz);
    return { g, halo, luz };
  }

  /* ---------- Escena ---------- */
  async function montar(host, op) {
    const T = await cargar();
    if (document.fonts?.load) await Promise.race([document.fonts.load("500 40px Outfit"), new Promise((r) => setTimeout(r, 1200))]);
    const chico = () => innerWidth < 900;
    const render = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    render.setPixelRatio(Math.min(devicePixelRatio || 1, chico() ? 1.75 : 2));
    render.shadowMap.enabled = true; render.shadowMap.type = T.PCFSoftShadowMap;
    render.toneMapping = T.ACESFilmicToneMapping; render.toneMappingExposure = 1.12;
    const lienzo = render.domElement; lienzo.className = "mundo__lienzo"; lienzo.style.touchAction = "pan-y"; lienzo.setAttribute("aria-hidden", "true");
    host.append(lienzo);
    const etiqueta = host.querySelector(".mundo__tag");

    const escena = new T.Scene();
    escena.add(new T.HemisphereLight("#8fa3c4", "#3a2413", 0.6));
    const luna = new T.DirectionalLight("#b9c8ea", 0.95); luna.position.set(7, 13, 6); luna.castShadow = true;
    luna.shadow.mapSize.setScalar(chico() ? 1024 : 2048); luna.shadow.radius = 5; luna.shadow.bias = -0.0006; luna.shadow.normalBias = 0.03;
    Object.assign(luna.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 2, far: 30 }); escena.add(luna);
    const llama = crearLlama(T); escena.add(llama.g);
    const camara = new T.PerspectiveCamera(FOV, 1, 1, 90);

    // Chispas que suben alrededor de la llama
    const N = 46, chispas = new Float32Array(N * 3), vida = Array.from({ length: N }, () => Math.random());
    const gch = new T.BufferGeometry(); gch.setAttribute("position", new T.BufferAttribute(chispas, 3));
    const pch = new T.Points(gch, new T.PointsMaterial({ color: "#ffb347", size: 0.055, transparent: true, opacity: 0.85, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); pch.frustumCulled = false; if (!QUIETO) escena.add(pch);

    let kit, m, foco = -1, W = 0, H = 0, vista = { cx: 0.5, cy: 0.5, w: 1, h: 1 };
    const cam = { obj: new T.Vector3(0, 0.6, 0), dist: 30, giro: 0.76, alto: 0.6 }, ir = { obj: new T.Vector3(0, 0.6, 0), dist: 30, giro: 0.76, alto: 0.6 };
    const desv = { x: 0, y: 0 }, desvIr = { x: 0, y: 0 };
    let arrastre = 0, giroMano = 0, puntero = 0;
    const v = new T.Vector3(), llamaIr = new T.Vector3(0, 4.2, 0);
    llama.g.position.copy(llamaIr);

    const encuadrar = () => {
      vista = { cx: 0.5, cy: 0.5, w: 1, h: 1, ...(op.vista ? op.vista(foco) : {}) };
      const asp = W / Math.max(1, H), alto = foco < 0 ? 5.75 : 2.35, ancho = foco < 0 ? 7.3 : 2.9;
      ir.dist = Math.max(alto / (TAN * vista.h), ancho / (TAN * asp * vista.w));
      desvIr.x = (0.5 - vista.cx) * W; desvIr.y = (0.5 - vista.cy) * H;
      if (foco < 0) { ir.obj.set(0, 0.1, 0); ir.giro = 0.72; ir.alto = 0.62; llamaIr.set(-2.9, 3.9, -1); }
      else { const p = m.areas[foco].pos; ir.obj.set(p.x, 0.95, p.z); ir.giro = 0.5 + (p.x + 3.4) * 0.03; ir.alto = 0.56; llamaIr.set(p.x + 1.05, 2.15, p.z - 0.9); }
    };
    const medir = () => {
      const r = host.getBoundingClientRect();
      if (!r.width || !r.height || (Math.round(r.width) === W && Math.round(r.height) === H)) return;
      W = Math.round(r.width); H = Math.round(r.height);
      render.setSize(W, H, false); camara.aspect = W / H;
      encuadrar();
      if (primera) { Object.assign(cam, { dist: ir.dist * 1.12, giro: ir.giro - 0.35 }); cam.obj.copy(ir.obj); desv.x = desvIr.x; desv.y = desvIr.y; }
      pedir();
    };

    let primera = true, visible = false, cuadro = 0, antes = 0;
    const pintar = (t) => {
      cuadro = 0;
      const paso = (t - antes) / 1000 || 0.016, dt = Math.min(0.05, paso); antes = t;
      const k = QUIETO ? 1 : 1 - Math.exp(-dt * 3.4), k2 = QUIETO ? 1 : 1 - Math.exp(-dt * 4.5);
      cam.obj.lerp(ir.obj, k); cam.dist += (ir.dist - cam.dist) * k; cam.alto += (ir.alto - cam.alto) * k;
      if (!arrastre) giroMano *= 1 - Math.min(1, dt * 1.6);
      cam.giro += (ir.giro + giroMano + puntero * 0.12 - cam.giro) * k;
      desv.x += (desvIr.x - desv.x) * k; desv.y += (desvIr.y - desv.y) * k;
      const ch = Math.cos(cam.alto) * cam.dist;
      camara.position.set(cam.obj.x + Math.sin(cam.giro) * ch, cam.obj.y + Math.sin(cam.alto) * cam.dist, cam.obj.z + Math.cos(cam.giro) * ch);
      camara.lookAt(cam.obj);
      camara.setViewOffset(W, H, desv.x, desv.y, W, H);

      m.nacer = QUIETO ? 9 : m.nacer + Math.min(0.25, paso);
      let encendidas = 0;
      m.areas.forEach((a, i) => {
        a.nivel += (a.meta - a.nivel) * k2; encendidas += a.nivel;
        a.luz.intensity = a.nivel * 15;
        a.brillos.forEach((b) => { b.m.emissiveIntensity = 0.03 + a.nivel * b.max; });
        const e = suave(Math.min(1, Math.max(0, (m.nacer - i * 0.09) / 0.7)));
        a.cosas.scale.set(0.9 + 0.1 * e, Math.max(0.001, e), 0.9 + 0.1 * e);
      });
      m.cable.emissiveIntensity = 0.15 + (encendidas / 6) * 3;

      const s = t / 1000;
      llama.g.position.lerp(v.copy(llamaIr).setY(llamaIr.y + (QUIETO ? 0 : Math.sin(s * 1.7) * 0.08)), QUIETO ? 1 : 1 - Math.exp(-dt * 2.9));
      llama.g.rotation.y = cam.giro + (QUIETO ? 0 : Math.sin(s * 0.9) * 0.35);
      const e = foco < 0 ? 1.15 : 0.5; llama.g.scale.lerp(v.set(e, e, e), k);
      const tit = QUIETO ? 1 : 1 + Math.sin(s * 9) * 0.05 + Math.sin(s * 14.3) * 0.04;
      llama.luz.intensity = 14 * tit; llama.halo.scale.setScalar(3.4 * tit);
      if (!QUIETO) {
        for (let i = 0; i < N; i++) {
          vida[i] += dt * (0.25 + (i % 5) * 0.05);
          if (vida[i] > 1) { vida[i] = 0; chispas[i * 3] = llama.g.position.x + (Math.random() - 0.5) * 0.7; chispas[i * 3 + 1] = llama.g.position.y - 0.1; chispas[i * 3 + 2] = llama.g.position.z + (Math.random() - 0.5) * 0.7; }
          chispas[i * 3] += Math.sin(s * 2 + i) * dt * 0.18; chispas[i * 3 + 1] += dt * (0.35 + (i % 4) * 0.12);
        }
        gch.attributes.position.needsUpdate = true;
      }
      render.render(escena, camara);

      if (etiqueta) {
        const ver = foco >= 0 && etiqueta.textContent;
        etiqueta.classList.toggle("is-on", Boolean(ver));
        if (ver) { v.copy(m.areas[foco].pos).setY(2.05).project(camara); etiqueta.style.transform = `translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * H}px) translate(-50%, -50%)`; }
      }
      if (primera) { primera = false; host.classList.add("is-lista"); }
      if (!QUIETO) pedir();
    };
    const pedir = () => { if (!cuadro && visible && !document.hidden && m && W) cuadro = requestAnimationFrame(pintar); };

    const cambiar = (id) => {
      const viejo = kit;
      if (m) escena.remove(m.mundo);
      kit = crearKit(T);
      m = construir(kit, id);
      escena.add(m.mundo);
      viejo?.basura.forEach((o) => o.dispose());
      foco = -1;
      if (W) { encuadrar(); if (!primera) cam.giro -= 0.5; }
      pedir();
    };
    const api = {
      cambiar,
      // Lleva la llama a un área; -1 vuelve a la vista completa
      enfocar(i, { acercar = true, nombre = "", hasta = false } = {}) {
        foco = acercar ? i : -1;
        m.areas.forEach((a, k) => { if (k === i || (hasta && k <= i)) a.meta = 1; else if (hasta) a.meta = 0; });
        encuadrar();
        if (!acercar && i >= 0) { const p = m.areas[i].pos; llamaIr.set(p.x, 3, p.z + 0.1); }
        if (etiqueta) etiqueta.textContent = nombre;
        pedir();
      },
      luces(lista) { m.areas.forEach((a, i) => (a.meta = lista === true || (Array.isArray(lista) && lista.includes(i)) ? 1 : 0)); pedir(); },
      medir: () => { W = 0; medir(); },
      foto: (px) => { render.render(escena, camara); return lienzo.toDataURL("image/webp", px || 0.86); },
    };
    cambiar(op.negocio);

    new ResizeObserver(medir).observe(host);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; antes = performance.now(); pedir(); }, { rootMargin: "80px" }).observe(host);
    document.addEventListener("visibilitychange", pedir);
    // Se puede girar arrastrando de lado; el scroll vertical sigue libre
    let x0 = 0;
    lienzo.addEventListener("pointerdown", (e) => { if (e.button) return; arrastre = 1; x0 = e.clientX - giroMano * -260; lienzo.setPointerCapture(e.pointerId); });
    lienzo.addEventListener("pointermove", (e) => {
      if (arrastre) giroMano = Math.max(-1.1, Math.min(1.1, (x0 - e.clientX) / 260));
      else if (e.pointerType === "mouse") puntero = (e.clientX / innerWidth - 0.5) * -2;
      pedir();
    });
    ["pointerup", "pointercancel"].forEach((t) => lienzo.addEventListener(t, () => { arrastre = 0; pedir(); }));
    lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); host.classList.remove("is-lista"); lienzo.remove(); });
    return api;
  }

  window.Mundo = { montar, cargar };
})();
