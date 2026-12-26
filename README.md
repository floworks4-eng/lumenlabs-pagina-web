# Lumen Labs - página web

Landing de Lumen Labs. Está hecha con HTML, CSS y JavaScript, sin instalar nada.

## Cómo verla

Abre `index.html` en el navegador.

## Para tener en cuenta

- El número de WhatsApp y el link del formulario se cambian arriba de `main.js`.
- Los botones de diagnóstico van a `lumenlabs.lat/formulario`, así que esa página tiene que seguir en el hosting.
- Las páginas de `rubros/` y la sección "¿Cuál es tu negocio?" del inicio salen de `herramientas/rubros.mjs` (soluciones y pantallas) y `herramientas/detalle.mjs` (problemas, beneficios, pasos y preguntas de cada negocio). Los textos se cambian ahí y después se corre `node herramientas/generar.mjs`.
- Las fachadas de cada negocio están en `assets/fachadas/`, una por rubro y con el fondo transparente.
- Los íconos que rodean cada fachada salen del tipo de pantalla de cada pieza (`ui` en `rubros.mjs`).
- El número de WhatsApp también está arriba de `rubro.js`.
- Cada fachada tiene dos tamaños: `nombre.webp` para pantallas grandes y `nombre-640.webp` para celulares. Si cambias una, cambia las dos.
- Las fotos de la portada van en `.avif`, y el `.jpg` queda para navegadores antiguos. Si cambias una, cambia las dos.
- Las letras (Outfit, Inter y Fraunces, con licencia OFL) están en `assets/fuentes/` y las librerías de animación en `lib/`, para no depender de otros sitios.
- `herramientas/cache-hosting.txt` tiene la configuración de caché y compresión para el hosting.
- En `referencias/` están las imágenes originales en buena calidad.
