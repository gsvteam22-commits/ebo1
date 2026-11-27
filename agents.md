# Agents — Efecto Buena Onda

> Archivo único de instrucciones para cualquier IA que trabaje en EBO.
> Sustituye a las copias anteriores de `agents.md` / `efectobuenaonda-agents.md`.
> Última revisión: 27/11/2026 (pantalla de artículo nueva + D1 + retirada de la web antigua).

## 🚨 Reglas permanentes (prioridad máxima)
- **PROHIBIDO borrar, eliminar o renombrar** archivos, carpetas o fragmentos de código sin autorización explícita del usuario. Si hay código muerto, duplicado o con errores: informar y esperar instrucciones.
- Solo se permite modificar código sin preguntar para corregir un error de sintaxis que impida la ejecución, y de la forma menos invasiva posible.
- **No desplegar** a efectobuenaonda.com (Cloudflare) sin orden explícita del usuario. Las revisiones se hacen en local primero.
- **Nunca escribir secretos** (ADMIN_TOKEN, claves de Mailjet, API keys) en ningún `.md`, en el código ni en commits. Los secretos viven solo en Cloudflare (`wrangler pages secret put`). Si encuentras uno escrito, avisa al usuario para que lo rote.

## Configuración del proyecto
- **Código fuente**: repositorio GitHub `gsvteam22-commits/mi-legado` (copia local en
  `Desktop\mi-legado`). `legado-26.11/` es solo una copia de trabajo sin Git.
  `legado-26.11_apartado/` guarda lo retirado del proyecto (con su `LEEME.txt`).
  (`recetas.ebo/` / `recetas-ebo` es el proyecto antiguo, archivado.)
- **URL base**: `https://efectobuenaonda.com`
- **Stack**: HTML + CSS + JS vanilla + Cloudflare Pages Functions (edge)
- **Base de datos**: Cloudflare D1 `ebo-db` (SQLite-compatible), binding `DB`
- **Hosting**: proyecto **Pages `efectobuenaonda`**, **conectado a GitHub**
  (`gsvteam22-commits/mi-legado`): cada push a `main` compila y publica en producción.
  Tiene los secretos (`ADMIN_TOKEN`, Mailjet), el binding D1 `DB` y el dominio
  `efectobuenaonda.com`. **No fusionar en `main` sin orden expresa**: es desplegar.
- **Despliegue manual** (alternativa): `wrangler pages deploy` desde una carpeta limpia
  (solo archivos públicos en `dist/` + `functions/`), primero a una rama de vista previa y
  después a `main`. Solo con orden expresa del usuario.
  Pages **no respeta `.assetsignore`**: los archivos internos se ocultan con
  `functions/_middleware.js` (404 para `.md`, `.sql`, `.toml`, `.jsonc`, `.yml`, `.mjs`,
  rutas con punto y las carpetas `/tests/`, `/scripts/`, `/migrations/`, `/node_modules/`).
- **Workers antiguos** (`mi-legado`, `efecto-buena-onda`): eliminados en Cloudflare. Su
  configuración (`wrangler.jsonc`, `src/`, `.assetsignore`, workflow de GitHub Actions)
  se retiró del repo el 27/11/2026.
- **Admin**: SPA en `/admin/` (login por token; pendiente migrar a Cloudflare Access)
- **Newsletter**: **Mailjet** vía `functions/api/newsletter.js` (MailerLite ya NO se usa)
- **Analytics**: GTM `GTM-MTGR27KT` (GA4) + Cloudflare Web Analytics
- **Comentarios**: Giscus

## Alcance: cultura urbana mundial (NUEVO)
La revista **ya no es solo de Barcelona**. Se edita desde Barcelona y publica sobre
ciudades de todo el mundo, con especial foco en **entrevistas** y en **viajes de
redacción**. Nada de lo que se escriba puede dar a entender un alcance local.

- **9 ciudades Cube y la lista vive en `CITIES`** (en `index.html`, dentro del IIFE):
  `barcelona`, `ciudad-mexico`, `buenos-aires`, `lisboa`, `berlin`, `londres`,
  `medellin`, `tokio`, `lagos`.
- `CITIES` es la **única fuente de verdad** del alcance geográfico. Al añadir una
  ciudad hay que tocar: `CITIES`, `EVENTS`, las tarjetas (`data-city`), el JSON-LD
  (`areaServed`) y el `sitemap.xml`.
- El barrio/distrito se llama **zona** en la agenda (`zone`) y se muestra junto al
  nombre de la ciudad en cada evento.
- «Verificado en barrio» pasa a **«Verificado in situ»**: el sello vale igual en
  cualquier ciudad.
- Redactar en pasado y con datos concretos: nombre de la ciudad, barrio, espacio y
  fecha. Si la pieza es de una ciudad que no está en la lista, se añade antes.

## Identidad visual (NUEVA — sustituye al amarillo/negro)
Concepto: **Brutalismo Editorial Híbrido**. La paleta amarillo `#FFD400` / negro `#0B0B0B` queda **retirada**; no volver a usarla.

| Token | Valor | Uso |
|---|---|---|
| Terracota (primario) | `#F27921` | Bloques de destaque, badges, estados activos |
| Azul petróleo (estructural) | `#1D3C4E` | Bordes, textos, navegación, botones (sustituye al negro) |
| Papel (fondo claro) | `#FAF8F5` | Fondo principal |
| Blanco tarjetas | `#FFFFFF` | Cards |
| Ácido (micro-detalles) | `#D9F99D` | Solo stickers "nuevo", sellos, hover |
| Noche (fondo oscuro) | `#11222C` | Modo oscuro (textos `#FAF8F5`, acentos `#F27921`) |

### Colores de texto por contraste (WCAG AA)
El terracota `#F27921` es para **fondos y bloques**, no para texto pequeño sobre claro (2,8:1). Usar estos tokens:

| Token CSS | Claro | Oscuro | Uso |
|---|---|---|---|
| `--on-orange` | `#11222C` | `#11222C` | Texto sobre fondo terracota (5,8:1; el petróleo solo da 4,2:1) |
| `--orange-text` | `#B8520E` | `#F27921` | Terracota como color de texto sobre fondo claro (categorías, enlace activo) |
| `--orange-on-petrol` | `#F79A55` | `#F27921` | Terracota como texto sobre fondo petróleo (cabecera de agenda, títulos del pie) |

- Bordes brutales: `2px solid` petróleo. Sombra dura: `6px 6px 0` (en oscuro, la sombra pasa a terracota).
- El modo oscuro **no invierte** la paleta: usa los tokens de `[data-theme="dark"]`.
- Tema guardado en `localStorage` con la clave `ebo-theme`.

### Tipografía (alojada en `/fonts/`, licencia OFL)
- **Fraunces** — titulares de artículos, crónicas, citas.
- **Syne** (700–800, mayúsculas) — navegación, secciones, bloques informativos.
- **Space Mono** — fechas, categorías, tiempos de lectura, metadatos, agenda.
- (Archivo Black / Inter / Bebas Neue quedan retiradas.)
- **No cargar desde Google Fonts**: envía la IP del visitante a Google sin consentimiento
  (RGPD) y bloquea el primer pintado. Las fuentes están en `/fonts/` (WOFF2, subconjunto
  latino, Fraunces y Syne variables) con su `OFL-*.txt`, y cada página las declara con
  `@font-face` en línea y precarga `fraunces-var.woff2`.
- La caché de `/fonts/*` es de un año (`immutable`): si se cambia un archivo, cambiar
  también su nombre.

## Estructura
| Archivo | Propósito |
|---|---|
| `index.html` | **Nueva home** (terracota/petróleo): ticker, cabecera, hero 60/40, preguntas, bento, agenda, boletín, FAQ, CTA fijo móvil |
| `gracias.html` | Página tras suscribirse (`noindex`), dispara evento `newsletter_signup` en dataLayer |
| `404.html`, `privacidad.html`, `aviso-legal.html`, `cookies.html`, `terminos-y-condiciones.html` | Páginas estáticas con el diseño nuevo |
| `cookies.js` | Aviso de cookies y Consent Mode (solo en las páginas generadas: artículos, secciones…) |
| `sw.js` | Service worker **de retirada**: borra las cachés de la PWA antigua y se desinstala. Nadie lo registra |
| `robots.txt` | SEO (el sitemap lo genera `functions/sitemap.xml.js`) |
| `wrangler.toml` / `package.json` | Cloudflare (binding D1) + scripts y pruebas |
| `schema.sql` | Esquema de D1 |
| `functions/[[path]].js` | SSR de artículos, secciones, autores y búsqueda (datos de D1 + respaldo) |
| `functions/_plantilla.js` | **Plantilla de las páginas generadas**, con el sistema visual de `index.html` |
| `functions/_articles.js` | Metadatos de los 249 artículos (respaldo de D1) + `getArticleWithDb` / `getAllArticlesWithDb` |
| `functions/_contenido.js` | Texto de los 249 artículos (respaldo de D1; copiado de `data.js` el 27/11/2026) |
| `functions/_security.js` | Cabeceras de seguridad de las respuestas de las Functions |
| `functions/api/` | `newsletter`, `articles` (panel), `migrate`, `_guard` (límite de intentos), `_middleware` (CORS + auth) |
| `functions/api/_sanitize.js` | Saneo del HTML de los artículos (lista blanca, sin DOM) |
| `admin/` | Admin SPA |
| `tests/` / `scripts/` | Pruebas (`npm test`) y migración de artículos a D1 |
| `migrations/` | SQL de migraciones (`0001_rate_limits.sql`, `articles-from-data.sql`) |

### Cómo encajan las piezas (desde el 27/11/2026)
- `/` es la **portada nueva** (`index.html`, estática). `functions/[[path]].js` la deja pasar.
- `/articulo/<id>`, `/buscar/<q>`, `/autor/<nombre>` y las secciones (`/musica`…) las genera
  `functions/[[path]].js` con **`functions/_plantilla.js`** (diseño de la portada, sin
  JavaScript de cliente salvo el tema y `cookies.js`). Un artículo pesa unos 29 KB.
- **D1 es la fuente de verdad del contenido** (es lo que edita `/admin`). Orden de lectura:
  1. la fila de D1 (`getArticleWithDb`, solo `published = 1`);
  2. si no existe o D1 falla, el catálogo estático de `_articles.js`;
  3. si la fila no tiene `fullContent`, el texto sale de `_contenido.js`.
  Las secciones, autores, búsqueda, sitemap y feed usan `getAllArticlesWithDb` (D1 manda
  y los que solo están en D1 se añaden), así que lo publicado desde el panel aparece solo.
- El HTML de los artículos se sanea al guardarlo en D1 (`functions/api/_sanitize.js`).
- `/gracias`, `/privacidad`, `/aviso-legal`, `/cookies`, `/terminos-y-condiciones`: páginas
  estáticas (Pages las sirve sin `.html`).
- `sitemap.xml` y `feed.xml` los generan Functions.
- Los 404 de las Functions sirven `404.html` con código 404.
- **Web antigua retirada el 27/11/2026**: `main.html`, `script.js`, `data.js`, `style.css`,
  `offline.html`, `manifest.json`, `index (6).html`, `/spotify/*`, `/api/ads/*`,
  `/api/contact` y `seed.sql`. Copia en `legado-26.11_apartado/` y en el historial de Git.
  `/main.html` redirige 301 a la portada.

### Pruebas (`npm test`)
| Fichero | Qué cubre |
|---|---|
| `tests/functions.test.mjs` | SSR con la plantilla nueva (D1, respaldo, listados, búsqueda, autor, `/tienda`), API, middleware, saneo del HTML, cabeceras |
| `tests/home.test.mjs` | `index.html` en jsdom: filtros, agenda, JSON-LD, enlaces |
| `tests/migration.test.mjs` | El SQL de migración de artículos (idempotencia, cobertura) |

`npm run migrate:articles` genera `migrations/articles-from-data.sql` (249 artículos
con su texto, a partir de `_articles.js` + `_contenido.js`). **Aplicada en producción el
27/11/2026.** Solo rellena `fullContent` de las filas existentes (no pisa título, imagen ni
autor) e inserta las que faltan; se puede repetir sin duplicar.
- D1 remoto **no admite `BEGIN TRANSACTION;` / `COMMIT;`** dentro de `--file`: hay que
  aplicar una copia sin esas dos líneas (cada archivo ya se ejecuta como una unidad).
- Antes de tocar D1 de producción: copia con
  `npx wrangler d1 export ebo-db --remote --table=articles --output=<archivo>.sql`.
  La del 27/11/2026 está en `legado-26.11_apartado/copias-d1/` (63 filas, antes de migrar).

### Ocultación temporal hasta constituir la sociedad
Boletín, colaboraciones con marcas y el botón «Agenda completa» están **comentados**,
no borrados. Buscar `TODO: Activar` en `index.html` y `privacidad.html`; cada marca explica
cómo restaurarlo.

**Secciones ocultas**: la única lista es `HIDDEN_SECTIONS` en `functions/_articles.js`
(hoy `tienda`, `recetas`, `cuidado-personal`, `farandula`). Una sección oculta:
- su listado (`/recetas`…) y todos sus artículos (`/articulo/recetas-…`) dan 404;
- no sale en la navegación de `_plantilla.js`, ni en el sitemap, ni en el RSS, ni en
  búsquedas, autores o «Sigue leyendo».

Para volver a publicar una sección basta con quitar su id de `HIDDEN_SECTIONS`.
(La tienda antigua vivía en `main.html`, ya retirado: al reactivarla habrá que rehacerla
con el diseño nuevo. Recetas, Cuidado personal y Farándula se ocultaron el 27/11/2026.)
La API `/api/newsletter` sigue activa aunque no haya formulario.

## Rutas
- URLs reales: `/articulo/<id>`, `/autor/<nombre>`, `/buscar/<término>` (servidas por `[[path]].js` con OG tags).
  `/buscar?q=…` (el formulario) redirige a `/buscar/<término>`. Búsqueda y autor son `noindex` / 404 si no hay artículos.
- Las rutas hash antiguas (`#articulo/…`) eran de la SPA retirada: no crear nuevas.
- `/privacidad`, `/aviso-legal` y `/cookies` existen. Privacidad y aviso legal siguen en
  `noindex` (y fuera del sitemap) hasta completar los datos del titular, marcados `[PENDIENTE]`.
- **Todavía no existen**: `/agenda` (su botón está comentado) y `/ciudad/<id>`.
- `/tienda`, `/recetas`, `/cuidado-personal` y `/farandula` (y sus artículos) responden 404
  mientras estén en `HIDDEN_SECTIONS`.

## Convenciones
- Indentación: 2 espacios.
- ID de artículos: `seccion-nombre` (ej. `musica-reggaeton`).
- (`data-route`, `data-article`, `data-product`, `data-load-more`… eran de la SPA retirada.)
- En la nueva home: `data-cat` (musica | barrio | estilo | visual | agenda | **entrevistas**) para filtrar, `data-filter` en las tarjetas de preguntas.
- `data-city` en cada tarjeta de artículo y en cada evento: id de `CITIES`.
- Imágenes: Unsplash o locales en `img/` (**minúscula**, Cloudflare distingue mayúsculas). Todas con `alt` descriptivo.
- Las páginas generadas no usan JavaScript para el contenido: todo sale del servidor.

## Checklist de lanzamiento
- [x] 404 personalizada → **verificar que devuelve código HTTP 404** con las URLs reales
- [x] CTA antes del scroll (hero)
- [x] Enlaces internos (relacionados + migas)
- [x] Página de agradecimiento (`gracias.html`)
- [x] Migas de pan
- [ ] Media kit / casos de colaboraciones con marcas (solo datos reales)
- [x] FAQs (+ schema FAQPage) en la home
- [x] Compromiso de respuesta: 48 horas laborables
- [x] CTA fijo en móvil (Agenda / Boletín)
- [x] robots.txt
- [x] Títulos y metadescripciones únicos (dinámicos + SSR)
- [x] Imagen OG por artículo → la imagen por defecto debe medir 1200×630
- [x] **Sitemap con TODOS los artículos** (dinámico: `functions/sitemap.xml.js`, 249 artículos de `_articles.js`)
- [ ] Search Console + envío del sitemap
- [ ] Testimonios reales (nunca inventados)
- [ ] Auditoría de `alt` en las imágenes de todos los artículos
- [x] Schema Organization + WebSite + Event (agenda) en la home
- [x] Consentimiento RGPD en el formulario del boletín
- [~] **GTM/GA4 solo tras aceptar cookies**: así lo hace `cookies.js` en las páginas de artículo
  (con enlace «Configurar cookies» en el pie). La portada y las legales no cargan GTM.
  Cloudflare Web Analytics lo inyecta Pages en todas las páginas: no usa cookies.
  **Ya no se cargan fuentes de Google**: `/fonts/` (Fraunces, Syne, Space Mono) en todas partes.
- [ ] Página Nosotros con el equipo real (revisar autores firmantes)
- [ ] Notificaciones push (OneSignal)
- [ ] Autenticación real del admin (Cloudflare Access)

## Pendiente de verificar (los documentos se contradicen)
- Número real de artículos: 249 en `_articles.js` + `_contenido.js` (coinciden en id).
  D1 de producción tiene **251** (27/11/2026): los 249 con su texto y 2 que solo existen en
  D1 y **no tienen texto**: `eventos-sevilla` y `recetas-agua-coco`. Con el código nuevo
  dan 404 hasta que se les ponga texto desde el panel (o se despubliquen).
- `/api/articles` devuelve ahora `fullContent` (50 por página, ~38 KB comprimidos).
- Estado del despliegue: **desfasado**. En producción está `ce2d450` (diseño antiguo en los
  artículos). La combinación está en la rama `feat/pantalla-articulo` (commit `4fa234b`),
  sin subir ni fusionar. Antes de fusionar en `main` hay que revisar por qué falló la
  compilación de Pages `f1c2c73`.
- `/api/newsletter`: **resuelto**. Acepta `{ email, consent, consentDate, source, cities }`, exige
  `consent === true` si llega `source` y guarda la prueba en D1 (`newsletter_consents`).
- Tabla `rate_limits` (límite de intentos de `functions/api/_guard.js`): **resuelto**.
  Creada en D1 de producción el 27/11/2026 con `migrations/0001_rate_limits.sql` (tabla +
  índice `idx_rate_limits_window`) y comprobada con una petición real a `/api/newsletter`.
  Si D1 fallara, `_guard.js` aplica un limitador en memoria.

## Para recordar siempre
- No duplicar artículos sin verificar.
- Content-first: cada card necesita artículo registrado.
- Los artículos de D1 tienen prioridad; si falla la API se usan los hardcodeados.
- Pages Functions: `export async function onRequest(context)`.
- Middleware en `functions/api/_middleware.js` (CORS + auth). POST/PUT/DELETE requieren `X-Admin-Token`.
- Las cabeceras de seguridad de las Functions van en `functions/_security.js`: las reglas de
  `_headers` **solo se aplican a los assets estáticos**, no a las respuestas de una Function.
- El HTML de los artículos se sanea al guardar (`functions/api/_sanitize.js`): lista blanca,
  sin dependencias (en Workers no hay DOM).
- Los datos estructurados (Event, FAQ, reseñas) solo con información real y visible en la página.

## Auditoría del snapshot `legado-26.11/` (26/11/2026)
Revisión hecha sobre la copia estática. 56 comprobaciones automáticas en `jsdom`
(filtros, agenda, formulario, JSON-LD) en verde.

### Resuelto en esta revisión
- Alcance global: title, description, OG/Twitter, JSON-LD (`areaServed` con los 9
  países, `knowsAbout`), marca, hero, FAQ, pie y `gracias.html`/`404.html`.
- Nueva sección **Ciudades** (`#citiesList`): 9 fichas que filtran portada y agenda a la vez.
- Agenda con **select de ciudad** + **select de barrio dependiente** (se repuebla al
  cambiar de ciudad) y 20 eventos de ejemplo en 9 ciudades.
- Filtros unificados: categoría + ciudad + búsqueda se combinan (AND) y avisan cuando
  la combinación no devuelve nada.
- Se corrigió el bug de la navegación por secciones: no desplazaba al bento.
- Se corrigió el `role="marquee"` inválido (ahora `role="region"`).
- Se corrigió el texto de búsqueda en mayúsculas/minúsculas (se mostraba en minúsculas).
- Se corrigió un falso positivo del fallback de imágenes: Chrome devuelve
  `naturalWidth=0` en los SVG (que sí se dibujan) y el logo entraba en modo rayado.
- `scrollIntoView` protegido con guarda por si el navegador no lo soporta.
- `robots.txt`: ya no bloquea `/gracias` (bloquear impedía aplicar su `noindex`).
- `_headers`: añadidos HSTS y CSP, y `X-Robots-Tag` en `/gracias` y `/admin`.

### Pendiente (no tocar sin autorización)
- `index (6).html` es una **copia obsoleta** de la portada (sin las correcciones de
  contraste AA, sin la pausa del ticker, con el alcance solo de Barcelona).
  **No se borra ni se renombra** sin orden explícita. Propuesta: moverlo a un
  `_legacy/` cuando el usuario lo autorice.
  OJO: `.assetsignore` ya lo excluye de la publicación, así que no llega a producción.
- `EVENTS` sigue siendo **datos de ejemplo** (con el `TODO` en el código). Por eso
  `injectEventSchema()` sigue desactivado: publicar eventos falsos penaliza.
- El formulario del boletín manda un campo nuevo `cities` (array de ids). Si la función
  `/api/newsletter` valida el cuerpo de forma estricta, hay que añadirlo allí.
- La API `/api/newsletter` espera JSON; el `action`/`method` del formulario (respaldo sin
  JavaScript) manda `application/x-www-form-urlencoded`. Alinear ambos.
- Los enlaces a redes sociales (`Instagram`, `TikTok`, `Spotify`, `YouTube`) siguen con
  `href="#"` y marcados con `data-pendiente`: no se inventan URLs de perfiles.
- Las tarjetas de artículo siguen con `href="#"`: al publicar deben apuntar a
  `/articulo/<id>` con un artículo registrado detrás.
- `/agenda`, `/privacidad`, `/aviso-legal`, `/cookies` y `/ciudad/<id>` no existen: la
  portada ya las enlaza. Crearlas antes de publicar.
- No hay `cookies.js` en este snapshot ni etiqueta de GTM: el evento
  `newsletter_signup` de `gracias.html` no llega a ninguna parte.
- El `sitemap.xml` solo lista la portada: faltan los artículos, autores y páginas de ciudad.

## Auditoría del 27/11/2026 (funciones y seguridad)

Revisión completa del repo y de `https://efectobuenaonda.com` (solo peticiones GET y
POST con email inválido). 135 comprobaciones automáticas en verde (`npm test`).

### Resuelto en el código (falta desplegar)
- **Rate limiting muerto**: `rate_limits` no existía en D1 y `_guard.js` se tragaba el
  error, así que `/api/newsletter` y `/api/contact` quedaban sin límite (8 POST seguidos
  = 0 × 429). Ahora `_guard.js` crea la tabla sola la primera vez y, si D1 falla, aplica
  un limitador en memoria. Con `migrations/0001_rate_limits.sql` queda en D1 de verdad.
- **XSS reflejado en `/autor/<slug>`**: `script.js` metía el autor de la URL en
  `innerHTML` sin escapar. Corregido con `esc()`.
- **Páginas legales inalcanzables**: el interceptor de enlaces de la SPA se comía
  `/privacidad`, `/aviso-legal`, `/cookies` y `/terminos-y-condiciones` y acababa en la
  portada. Ahora hay una lista de rutas solo-servidor (`SERVER_ONLY_ROUTES`).
- **500 en `/buscar/%` y `/autor/%`**: `decodeURIComponent` lanzaba `URIError`.
- **Cabeceras de seguridad**: las reglas de `_headers` no se aplican a las respuestas de
  una Function, así que las 249 páginas de artículo iban sin CSP ni X-Frame-Options.
  Ahora las pone `functions/_security.js`.
- **Fuga de IP a Google**: fuera el `@import` de Google Fonts, su `<link>` en el SSR y
  el `<noscript>` de GTM que estaba en el `<body>`. Las fuentes son las de `/fonts/`.
- **Fuga de tokens de Spotify**: `/spotify/token` y `/spotify/disconnect` exigen
  `X-Admin-Token`; además se corrigió el open redirect de `?state=` (validado con un
  nonce de un solo uso).
- **XSS almacenado**: el `fullContent` de D1 se inyectaba crudo. Ahora se sanea al
  guardar (`functions/api/_sanitize.js`).
- **D1 como fuente de verdad**: el SSR y el sitemap/feed leen de D1 (con respaldo en
  `_articles.js`). El texto del artículo sale ya en el HTML de la respuesta
  (bloque `#articleSsr`), y la SPA lo reutiliza sin duplicarlo.
- **Filtro por ciudad de la home**: solo una tarjeta tenía `data-city` y al elegir
  ciudad se grises todas. Ahora las piezas sin ciudad se muestran como *generales* y
  el estado lo dice.
- **`aria-current` duplicado** en la navegación, **doble handler** en «Cargar más»
  (revelaba 12 tarjetas), **búsqueda sin acentos**, **mojibake** (`ño.`), **texto suelto**
  en `main.html`, **CSS ausente** del lightbox y la barra de compartir, **banner de
  cookies** sin foco ni `Esc` y con el panel que alternaba, **admin** que mostraba
  «no hay artículos» con un token inválido.

### Pendiente de decidir
- ~~Migrar las 249 páginas de artículo al diseño nuevo~~ **Hecho** (27/11/2026):
  `functions/_plantilla.js`. Ver «Cómo encajan las piezas».
- ~~`data.js` se descarga en cada artículo~~ **Hecho**: retirado; el texto va en el HTML.
- **La agenda sigue siendo de datos de ejemplo** (`EVENTS_ARE_SAMPLE`): no publicar
  `Event` en el JSON-LD ni el sello «Verificado in situ» hasta tener planes reales.
- **Las tarjetas de la home no tienen ciudad**: el corpus sigue siendo de Barcelona,
  Madrid, Valencia y Sevilla; `CITIES` solo lista nueve ciudades. Hay que decidir si se
  añaden esas ciudades o si se reescriben las piezas con datos concretos.
- **Duplicar contenido en `/autor/<slug>`**: indexable y con el mismo shell que la
  portada. Conviene `noindex` hasta que tenga contenido propio.
- ~~Código muerto de la SPA, Spotify, `index (6).html`~~ **Retirado** con autorización
  (27/11/2026). Queda sin uso, conservado a propósito, el código antiguo de
  `functions/[[path]].js` (`getShellBody`, `head`, `htmlTemplate`, `notFoundHtml`,
  `articleMarkup`, `injectArticle` y la portada SSR): no se borra sin orden.
- **Texto de los artículos con alcance local** (Barcelona, Madrid, «tu barrio»): choca con
  el alcance mundial. Es contenido: decidir con el usuario.

## Auditorías anteriores
Las secciones «Auditoría del snapshot `legado-26.11/` (26/11/2026)» y «Auditoría del
27/11/2026» son **históricas**: varias de sus tareas ya están hechas (enlaces reales en
las tarjetas y redes, páginas legales, sitemap dinámico, `cookies.js`, retirada de
`index (6).html`). Lo vigente es lo que dicen las secciones de arriba.
