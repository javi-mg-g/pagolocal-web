# pagolocal-web

Web pública de PagoLocal. Se publica con **GitHub Pages** en `https://pagolocal.xyz` (cada push a `main` se despliega solo).

## Páginas

| Página | Para quién | Archivo |
|---|---|---|
| Inicio | Vecinos (usuarios de la app) | `index.html` |
| Comercios | Tiendas y servicios | `comercios.html` |
| Restauración | Bares y restaurantes | `restauracion.html` |
| (antigua) | Redirige a `comercios.html` para no romper enlaces viejos | `negocios.html` |
| Entradas | Eventos y venta de entradas | `entradas.html` |
| Ayuda, legales, reset… | — | `ayuda.html`, `privacy.html`, `terms.html`, `reset.html`, `canjear.html`, `404.html`, `v.html`, `p/` |

## Estilos y textos

- `web.css`: estilos de Inicio, Comercios y Restauración.
- `web.js`: idiomas (ES · VA · EN) y el botón mensual/anual de precios.
- `visitas.js`: contador de visitas propio (sin cookies). Para medir otra página, añade `<script src="visitas.js" defer></script>` antes de `</body>`. Los datos se ven en el dashboard admin → Web pública.
- `styles.css`: estilos de las demás páginas (legales, ayuda, entradas…). No mezclar.

## Cómo cambiar cosas

| Quiero cambiar… | Edito… |
|---|---|
| Un texto en castellano | Directamente el HTML de la página |
| Ese mismo texto en valencià o inglés | `web.js`, en `I18N.va` / `I18N.en`, la clave `tNN` que lleva el elemento en `data-i18n="tNN"` |
| Colores | Variables al principio de `web.css` |
| Precios | El HTML de la sección `#precios` de `comercios.html` y `restauracion.html` |

Idioma: se elige con los botones ES · VA · EN, con `?lang=va` / `?lang=en` en la dirección, o se recuerda del último uso. Un navegador en catalán/valenciano entra directamente en VA.

Las versiones anteriores de la web están guardadas fuera de esta carpeta (ver `_LEEME.txt` de la entrega del 25-nov-2026) y en la rama `archivo-web-2026-11` del repositorio.
