# Lumen Labs - página web

Landing de Lumen Labs. Está hecha con HTML, CSS y JavaScript, sin instalar nada.

## Cómo verla

Abre `index.html` en el navegador.

## Para tener en cuenta

- El número de WhatsApp y el link del formulario se cambian arriba de `main.js`.
- Los botones de diagnóstico van a `lumenlabs.lat/formulario`, así que esa página tiene que seguir en el hosting.
- Las páginas de `rubros/` y la sección "Elige tu negocio" del inicio salen de `herramientas/rubros.mjs`. Los textos se cambian ahí y después se corre `node herramientas/generar.mjs`.
- Las fachadas de cada negocio están en `assets/fachadas/`, una por rubro y con el fondo transparente.
- Los íconos que rodean cada fachada salen del tipo de pantalla de cada pieza (`ui` en `rubros.mjs`).
- El número de WhatsApp también está arriba de `rubro.js`.
- En `referencias/` están las imágenes originales en buena calidad.
