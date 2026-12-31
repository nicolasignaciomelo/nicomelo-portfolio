# nicomelo.com — Nicolás Melo · Director de Fotografía

Portafolio estático multipágina de Nicolás Melo, director de fotografía. Home cinematográfica minimalista en blanco y negro con reel en bucle, una selección de tres piezas destacadas, CTA, sección de Instagram y footer; Showreel, Narrativa, Música, Publicidad y Contacto tienen páginas propias. Contacto integra además la bio con imagen. Incluye fichas de Míniver — Noche Abismal, No es la vida que esperabas — Rodricc, Esta noche — Carolina Donati, Brooks Neria — Telluride, Infama, Expiación, A Rececho, Haerentia, La Cita, La Silla Vacía, Noche no te vayas, Richard Gere — ONU-Hábitat, Savida, Melo's — Micro documental, Scarlette Bonnie, Dani Novoa — Fashion Film y Cerveza Patanel, además de Cerveza Ámbar.

- Sin build ni dependencias de npm: el CSS, el JS, la fuente, los posters y el loop viven en `assets/`. La API de IFrame de YouTube solo se carga al pulsar play en las fichas que siguen usando YouTube.
- Todos los pósters de proyecto y del showreel están centralizados en `assets/posters/` y se referencian con rutas relativas.
- Selector ES / FR / EN persistente en `localStorage` (`nm-lang`); actualiza textos, navegación, `<html lang>`, título y metadatos.
- Navegación multipágina real: `index.html`, `showreel.html`, `narrativa.html`, `musica.html`, `branded-content.html`, `contacto.html` y las fichas de cada proyecto. Las antiguas URLs `proyectos.html` y `sobre-mi.html` redirigen para no romper enlaces.
- Hero `100vh` en el home con loop local seguro del showreel, botón de pausa/reanudar y botón `SCROLL` (sin monograma).
- El reel completo se reproduce en `showreel.html` con un `<video>` nativo desde Cloudflare R2.
- Las fichas de Míniver, No es la vida que esperabas — Rodricc, Esta noche — Carolina Donati, Brooks Neria — Telluride, Infama, Expiación, A Rececho, Haerentia, La Cita, La Silla Vacía, Noche no te vayas, Richard Gere — ONU-Hábitat, Savida, Melo's — Micro documental, Scarlette Bonnie, Dani Novoa — Fashion Film, Cerveza Patanel y Cerveza Ámbar concentran el vídeo y los créditos; las tarjetas y el home solo enlazan a ellas.
- Reproductor cinematográfico compartido para las fichas de YouTube: modal oscuro, controles propios, sin chrome ni recomendaciones de YouTube.
- Home con una selección fija de tres piezas (Showreel 2026, Infama y Míniver), con imágenes seguras y sin créditos.
- Contacto con email y copiar al portapapeles, teléfono, Instagram y LinkedIn, e incluye la bio de «Sobre mí» con imagen y un formulario que envía los mensajes mediante FormSubmit AJAX.
- Listo para GitHub Pages con dominio propio (`CNAME` = `nicomelo.com`).

## Contenido del repositorio

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Home: hero con loop seguro, selección de tres piezas, CTA, sección de Instagram y footer. |
| `showreel.html` | Página del showreel: `<video>` nativo del reel completo desde Cloudflare R2, con el póster actual. |
| `narrativa.html` | Categoría Narrativa: tarjetas de Infama, Expiación, A Rececho, Haerentia, La Cita, La Silla Vacía y Noche no te vayas enlazadas a sus fichas. |
| `musica.html` | Categoría Música: tarjetas de Míniver — Noche Abismal, No es la vida que esperabas — Rodricc, Esta noche — Carolina Donati y Brooks Neria — Telluride enlazadas a sus fichas. |
| `branded-content.html` | Categoría Publicidad: bloques Comerciales (Cerveza Patanel y Cerveza Ámbar), Moda (Scarlette Bonnie y Dani Novoa — Fashion Film) y Branded Content (Richard Gere — ONU-Hábitat, Savida y Melo's — Micro documental). |
| `publi.html` | Redirección legacy a `branded-content.html` para no romper enlaces antiguos. |
| `contacto.html` | Contacto en dos columnas: imagen + datos a la izquierda; bio + selector de camino a la derecha. El selector muestra el formulario rápido o el acceso al brief; FormSubmit y privacidad se mantienen. |
| `brief.html` | Formulario brief: `noindex, nofollow`, accesible desde Contacto y fuera del menú principal y del sitemap. |
| `brief-9f3k2x.html` | Redirección legacy a `brief.html` para enlaces antiguos. |
| `assets/brief-form.js` | Lógica del brief: validación, PDF con jsPDF y envío con EmailJS. |
| `aviso-legal.html` | Aviso legal: titular, contacto, carácter de portfolio, propiedad intelectual y enlaces. |
| `politica-privacidad.html` | Política de privacidad: responsable, formulario de contacto, FormSubmit, base jurídica, destinatarios, transferencias, conservación, derechos y AEPD. |
| `politica-cookies.html` | Política de cookies: Cloudflare Web Analytics y FormSubmit sin cookies; localStorage de idioma. |
| `miniver-noche-abismal.html` | Ficha del videoclip: iframe estándar de YouTube y créditos completos de Míniver — Noche Abismal. |
| `no-es-la-vida-que-esperabas.html` | Ficha del videoclip de Rodricc: iframe estándar de YouTube y créditos completos. |
| `esta-noche.html` | Ficha del videoclip de Carolina Donati: modal con vídeo nativo desde Cloudflare R2 y créditos completos. |
| `brooks-neria-telluride.html` | Ficha del directo de Brooks Neria: reproductor, descripción y créditos completos. |
| `infama-short-film.html` | Ficha del cortometraje Infama: modal con vídeo nativo desde Cloudflare R2 y créditos completos. |
| `expiacion.html` | Ficha del cortometraje Expiación: modal con vídeo nativo desde Cloudflare R2 y créditos completos. |
| `a-rececho.html` | Ficha del cortometraje A Rececho: iframe estándar de YouTube (`sr7ixpNV2Bg`), sinopsis y créditos completos. |
| `haerentia.html` | Ficha del cortometraje Haerentia: vídeo nativo desde Cloudflare R2 y créditos completos. |
| `la-cita.html` | Ficha del cortometraje La Cita: vídeo nativo desde Cloudflare R2, descripción y créditos completos. |
| `la-silla-vacia.html` | Ficha del cortometraje La Silla Vacía: vídeo nativo desde Cloudflare R2, descripción y créditos completos. |
| `noche-no-te-vayas.html` | Ficha del cortometraje Noche no te vayas: vídeo nativo, galería de 19 stills y créditos pendientes. |
| `scarlette-bonnie.html` | Ficha del fashion film Scarlette Bonnie: reproductor y créditos base. |
| `dani-novoa-fashion-film.html` | Ficha del fashion film de Dani Novoa: reproductor, descripción y créditos. |
| `patanel-publi.html` | Ficha de Cerveza Patanel: vídeo nativo desde Cloudflare R2 y créditos ES/FR/EN. |
| `cerveza-ambar.html` | Ficha de Cerveza Ámbar: vídeo nativo con controles personalizados, créditos y galería de 16 stills desde R2 con lightbox. |
| `richard-gere-onu-habitat.html` | Ficha de Richard Gere — ONU-Hábitat: modal con vídeo nativo desde R2, descripción y crédito base de fotografía. |
| `savida.html` | Ficha de Savida: modal con vídeo vertical nativo desde R2, descripción y crédito base de fotografía. |
| `melos-micro-documental.html` | Ficha de Melo's — Micro documental: modal con vídeo nativo desde R2, descripción y crédito base de fotografía. |
| `proyectos.html` | Redirección legacy a `index.html` (no tiene enlace en el menú). |
| `sobre-mi.html` | Redirección legacy a `contacto.html#sobre-mi` (no tiene enlace en el menú). |
| `sitemap.xml` | Sitemap de las 27 URLs reales (home, categorías, Showreel, Contacto, 18 fichas y 3 páginas legales); excluye las redirecciones legacy. |
| `robots.txt` | Permite el rastreo y declara `sitemap.xml`. |
| `assets/styles.css` | Estilos compartidos por todas las páginas, incluidos subtítulos de proyecto, parrilla de tarjetas y selección del home. |
| `assets/app.js` | Traducciones ES/FR/EN, idioma persistente, menú móvil, vídeo del hero, reproductor de YouTube y reproductor nativo en modal, copiar email y SCROLL. |
| `assets/fonts/jost-latin-wght-normal.woff2` | Jost variable 300–700 servida en local. |
| `assets/fonts/OFL.txt` | Licencia SIL Open Font License de Jost. |
| `assets/showreel-loop.mp4` | Loop seguro del hero: 12 s, 1080p, H.264, sin audio, `faststart` (~2,4 MB). |
| `assets/posters/showreel.jpg` | Poster del loop: fotograma seguro en 00:06.3 (detalle de vaso). |
| `assets/posters/miniver-noche-abismal.jpg` | Poster 16:9 del videoclip «Míniver — Noche Abismal». |
| `assets/posters/no-es-la-vida-que-esperabas.jpg` | Poster 16:9 del videoclip «No es la vida que esperabas — Rodricc». |
| `assets/posters/esta-noche.jpg` | Póster 16:9 de «Esta noche», desde el `maxresdefault` de YouTube. |
| `assets/posters/brooks-neria-telluride.jpg` | Póster 16:9 de «Brooks Neria — Telluride». |
| `assets/posters/infama.jpg` | Poster 16:9 del cortometraje Infama. |
| `assets/posters/expiracion.jpg` | Poster 16:9 del cortometraje Expiación. |
| `assets/posters/a-rececho.jpg` | Miniatura 1280×720 del vídeo de YouTube de A Rececho. |
| `assets/posters/haerentia.jpg` | Poster 16:9 del cortometraje Haerentia. |
| `assets/posters/la-cita.jpg` | Póster 16:9 de «La Cita», desde el `maxresdefault` de YouTube. |
| `assets/posters/la-silla-vacia.jpg` | Póster 16:9 de «La Silla Vacía», desde el `maxresdefault` de YouTube. |
| `assets/posters/scarlette-bonnie.jpg` | Poster 16:9 del fashion film Scarlette Bonnie. |
| `assets/posters/dani-novoa-fashion-film.jpg` | Poster 16:9 del fashion film de Dani Novoa. |
| `assets/posters/patanel-publi.jpg` | Póster 16:9 de «Cerveza Patanel», extraído del vídeo. |
| `assets/posters/cerveza-ambar.jpg` | Póster 16:9 de «Cerveza Ámbar», optimizado a partir de `Cerveza Ambar_WEB1.jpg`. |
| `assets/posters/richard-gere-onu-habitat.jpg` | Póster nativo 1280×676 de «Richard Gere — ONU-Hábitat». |
| `assets/posters/savida.jpg` | Póster vertical 1080×1920 de «Savida». |
| `assets/posters/melos-micro-documental.jpg` | Póster nativo 1280×824 de «Melo's — Micro documental». |
| `assets/instagram/instagram-2026-01.jpg`…`instagram-2026-07.jpg` | Siete imágenes 4:5 (1080×1350; las piezas 04 y 07 son menores para no ampliarlas) del carrusel. |
| `assets/instagram/instagram-placeholder.jpg` | Monograma NM de respaldo para el carrusel; solo se muestra si una de las siete imágenes falla o no existe. |
| `assets/img/nico-bio.jpg` | Imagen optimizada de la bio de Contacto (1080 × 1489). |
| `assets/projects/w1.svg`…`w6.svg` | Placeholders gráficos legacy, retirados de las páginas y no referenciados actualmente. |
| `CNAME` | Dominio personalizado de GitHub Pages. **No lo borres.** |
| `.nojekyll` | Evita el procesado de Jekyll en GitHub Pages. **No lo borres.** |

## Páginas y navegación

- La marca `NICO MELO` de la cabecera (y del menú móvil) enlaza siempre a `index.html`.
- La cabecera de la Home se muestra transparente sobre el hero con un degradado y `text-shadow`; al superar 24 px de scroll recibe `.is-scrolled` con fondo `rgba(10,10,10,.88)`, blur, borde inferior y una sombra sutil. Las páginas interiores llevan `body.no-hero` y muestran la cabecera siempre sólida en `#0A0A0A`, sin degradado.
- Las 27 páginas reales incluyen un botón fijo «Volver arriba» (`href="#top"`, `id="top"` en el `<body>`). Aparece cuando `window.scrollY > 400`, usa scroll suave y respeta `prefers-reduced-motion`; no se añade a las 3 redirecciones.
- El menú superior y el menú móvil tienen exactamente cinco entradas: `SHOWREEL` → `showreel.html`, `NARRATIVA`/`NARRATIVE` → `narrativa.html`, `MÚSICA`/`MUSIQUE`/`MUSIC` → `musica.html`, `PUBLICIDAD`/`PUBLICITÉ`/`ADVERTISING` → `branded-content.html` y `CONTACTO`/`CONTACT` → `contacto.html`. La página actual se marca con `aria-current="page"`.
- El botón `SCROLL` del hero baja a la sección `#seleccion` del home mediante JavaScript. Se conservan los anclajes heredados `#proyectos` y `#trabajos` dentro de esa sección para enlaces antiguos.
- El home contiene: hero con showreel, selección de tres piezas, CTA `HABLEMOS / RODEMOS` (FR `PARLONS / TOURNONS`, EN `LET'S TALK / LET'S SHOOT`) y footer. No muestra créditos.
- La selección del home enlaza a `showreel.html`, `infama-short-film.html` y `miniver-noche-abismal.html`.
- `proyectos.html` y `sobre-mi.html` existen solo como redirecciones legacy para que los enlaces antiguos no den error. No aparecen en el menú.

## Reel y vídeo

El loop actual del hero es `assets/showreel-loop.mp4` (12 s, H.264, 1080p, sin audio, `faststart`, ~2,4 MB), extraído del tramo **00:00–00:12** del reel `Z9Kmcygf31g`: barra, brindis, detalle de vaso, foosball y calle. No incluye la escena íntima que había en el loop anterior. El poster es un fotograma seguro del mismo tramo (00:06.3); el antiguo `assets/showreel.mp4` se eliminó.

- El vídeo tiene `muted`, `loop`, `playsinline`, `preload="metadata"` y `poster`. El autoplay se inicia por JavaScript para poder respetar `prefers-reduced-motion`: con movimiento reducido queda el poster y el botón permite reproducirlo manualmente.
- El botón `PAUSAR VÍDEO` / `REANUDAR VÍDEO` controla el loop.
- El enlace `VER REEL COMPLETO` del home carga `showreel.html`. En esa página, el reel completo se reproduce directamente en un `<video>` nativo desde Cloudflare R2, con el póster actual y controles nativos.
- El modal reproductor compartido se usa en las fichas que aún lo conservan para vídeo nativo. Brooks Neria — Telluride ya no lo utiliza: muestra un iframe estándar de YouTube. Al abrirse pausa el loop del home si existe; al cerrarse destruye el player y devuelve el foco.
- Para regenerar el loop y el poster:
  ```bash
  ffmpeg -ss 0 -t 12 -i reel-source.mp4 -an -c:v libx264 -preset slow -crf 28 \
    -profile:v high -level 4.0 -pix_fmt yuv420p -movflags +faststart \
    -vf "scale=1920:1080:flags=lanczos" assets/showreel-loop.mp4
  ffmpeg -ss 6.3 -i reel-source.mp4 -frames:v 1 -q:v 2 assets/posters/showreel.jpg
  ```
- Si cambias de reel, actualiza en `showreel.html` el `source` de `REEL_2026_WEB.mp4` y el póster, además de `assets/showreel-loop.mp4` y `assets/posters/showreel.jpg`.
- En las fichas con modal de YouTube, el reproductor usa la YouTube IFrame API con `controls=0`, `modestbranding=1`, `rel=0`, `iv_load_policy=3` y controles propios (play/pausa, progreso, tiempo, silencio y pantalla completa). El iframe no se carga hasta el primer play. Al pausar se muestra un poster propio que tapa la interfaz de YouTube; al terminar se tapa la pantalla final con una capa de repetición. Al cerrar el modal se destruye el player.
- En los reproductores de YouTube, el iframe va dentro de `.yt-clip`, sobredimensionado con escala uniforme 16:9 para recortar la barra superior de título/canal; en pantallas de hasta 1000 px el recorte superior se amplía. El overlay inferior oculta el logo de YouTube. El iframe y el overlay llevan `pointer-events: none`; los controles propios quedan por encima con `z-index` superior.
- **Showreel**, **Haerentia**, **La Cita**, **La Silla Vacía**, **Scarlette Bonnie**, **Dani Novoa — Fashion Film**, **Noche no te vayas** y **Cerveza Patanel** no usan YouTube ni modal: reproducen directamente MP4 desde Cloudflare R2 con `<video controls preload="metadata" playsinline poster="...">`, manteniendo el póster actual; el vídeo se muestra a su proporción nativa y sin overlays de recorte. Noche no te vayas tiene además una galería de 19 stills de R2 con `loading="lazy"`.
- **Cerveza Ámbar** se reproduce como MP4 directo desde R2 con controles personalizados inline (play/pausa, progreso, tiempo, silencio y pantalla completa) y una galería de 16 stills con lightbox accesible.
- **Infama**, **Expiación**, **Esta noche — Carolina Donati**, **Richard Gere — ONU-Hábitat**, **Savida** y **Melo's — Micro documental** conservan el modal compartido, pero reproducen un `<video>` nativo desde Cloudflare R2 con controles propios, sonido activo al pulsar play y sin recortes, sombras ni degradados sobre el vídeo. Savida es vertical y limita su altura en el modal.
- **No es la vida que esperabas — Rodricc**, **Míniver — Noche Abismal**, **A Rececho** y **Brooks Neria — Telluride** incrustan un iframe estándar de YouTube (`youtube-nocookie.com`) visible directamente en la ficha, sin fachada, modal, recortes ni controles personalizados.

## Categorías y proyectos

- **Narrativa**: `narrativa.html` muestra siete tarjetas (Infama, Expiación, A Rececho, Haerentia, La Cita, La Silla Vacía y Noche no te vayas) y enlaza a sus fichas. Para añadir otra pieza, crea su ficha con el bloque `.music-project`, añade una tarjeta en `narrativa.html` y, si corresponde, en la selección del home.
- **Música**: `musica.html` muestra las tarjetas de **Míniver — Noche Abismal** (iframe estándar de YouTube `L_secAidxks`), **No es la vida que esperabas — Rodricc** (iframe estándar de YouTube `Ary0HLS8rUU`), **Esta noche — Carolina Donati** (vídeo nativo desde Cloudflare R2) y **Brooks Neria — Telluride** (iframe estándar de YouTube `CxWo_f2j-cg`), y enlaza a sus fichas.
- **Publicidad**: `branded-content.html` organiza tres bloques: **Comerciales** (Cerveza Patanel), **Moda** (Scarlette Bonnie y Dani Novoa — Fashion Film) y **Branded Content** (Richard Gere — ONU-Hábitat, Savida y Melo's — Micro documental). El HTML incluye comentarios de estructura para añadir tarjetas en cada bloque sin tocar el resto.
- **Selección del home**: tres tarjetas fijas (Showreel 2026, Infama y Míniver — Noche Abismal) con imágenes seguras/profesionales y sin créditos. Si se cambia la selección, mantén tres piezas y evita placeholders genéricos.
- **Tarjetas de proyecto**: todas usan la misma proporción 16:9, `height: 100%` dentro de una cuadrícula con `align-items: stretch` y captions ancladas abajo a la izquierda. Las imágenes usan `object-fit: cover`. Los pósters nuevos de Branded Content conservan la proporción nativa del vídeo para el modal (Savida es vertical) y las tarjetas los recortan a 16:9.
- Las antiguas tarjetas placeholder y el bloque de «Últimos trabajos» se retiraron. Los SVG `assets/projects/w1.svg`…`w6.svg` quedan como assets legacy sin referencia.
- Las claves de texto para las fichas son `field.*`, `role.director`, `specs.digital`, `w1.*`…`w6.*`, `filter.*` y `cat.*` dentro de `I18N` en `assets/app.js`, aunque las fichas actuales usan sobre todo `music.*`, `cat.*`, `music.category`, `project.*` y `music.credits`.

## Fichas y créditos

- Las fichas son `miniver-noche-abismal.html`, `no-es-la-vida-que-esperabas.html`, `esta-noche.html`, `brooks-neria-telluride.html`, `infama-short-film.html`, `expiacion.html`, `a-rececho.html`, `haerentia.html`, `la-cita.html`, `la-silla-vacia.html`, `noche-no-te-vayas.html`, `richard-gere-onu-habitat.html`, `savida.html`, `melos-micro-documental.html`, `scarlette-bonnie.html`, `dani-novoa-fashion-film.html` y `patanel-publi.html`. El vídeo y los créditos están **solo** en ellas; el home y las páginas de categoría solo muestran tarjetas que enlazan a las fichas.
- **Míniver — Noche Abismal**: categoría **Música / Videoclip**, iframe estándar de YouTube `L_secAidxks` incrustado directamente; créditos completos con «Director de fotografía: Nicolás Melo».
- **No es la vida que esperabas — Rodricc**: categoría **Música / Videoclip**, iframe estándar de YouTube `Ary0HLS8rUU` incrustado directamente; créditos completos con «Director de fotografía: Nicolás Melo», departamento de arte, maquillaje/peluquería/FX, protagonistas y figuración.
- **Esta noche — Carolina Donati**: categoría **Música / Videoclip**, vídeo MP4 directo desde Cloudflare R2 en modal nativo; créditos completos con «Director de Fotografía (DoP): Nicolás Melo» y «Edición y Etalonaje: Andrei Arrunategui, Nicolás Melo», más nota «© 2025».
- **Brooks Neria — Telluride**: categoría **Música / Directo**, iframe estándar de YouTube `CxWo_f2j-cg` del canal oficial de Brooks Neria; descripción propia de la ficha, créditos de equipo, grupo de músicos y ubicación Los Pequeños Seres.
- **Infama**: categoría **Narrativa**, vídeo MP4 directo desde Cloudflare R2 en modal nativo; créditos completos con «Director de fotografía: Nicolás Melo» y «Guion y Dirección: Chema Ramírez».
- **Expiación**: categoría **Narrativa**, vídeo MP4 directo desde Cloudflare R2 en modal nativo; créditos completos con «Dirección de fotografía: Nicolás Melo» destacada.
- **A Rececho**: categoría **Narrativa**, iframe estándar de YouTube (`sr7ixpNV2Bg`) para el vídeo completo, sinopsis oficial y créditos completos; «DoP: Nicolás Melo» destacado.
- **Haerentia**: categoría **Narrativa**, vídeo MP4 directo desde Cloudflare R2; créditos completos con «Dirección de fotografía, montaje y color grading: Nicolás Melo» destacada.
- **La Cita**: categoría **Narrativa / Cortometraje**, vídeo MP4 directo desde Cloudflare R2; descripción propia de la ficha y créditos completos con «Dop y colorista: Nicolás Melo».
- **La Silla Vacía**: categoría **Narrativa / Cortometraje**, vídeo MP4 directo desde Cloudflare R2; descripción propia de la ficha y créditos completos con «DoP: Nicolás Aguilera».
- **Noche no te vayas**: categoría **Narrativa / Cortometraje**, vídeo MP4 directo desde Cloudflare R2 y galería de 19 stills; sin créditos inventados.
- **Scarlette Bonnie**: categoría **Publicidad**, vídeo MP4 directo desde Cloudflare R2; crédito base «Director de fotografía: Nicolás Melo» y espacio comentado para más créditos.
- **Dani Novoa — Fashion Film**: categoría **Fashion Film / Publicidad**, vídeo MP4 directo desde Cloudflare R2; descripción propia de la ficha y créditos de modelo, producción y dirección de fotografía, con el bloque preparado para más nombres.
- **Cerveza Patanel**: categoría **Publicidad**, vídeo MP4 directo desde Cloudflare R2; créditos completos con roles traducidos ES/FR/EN.
- **Cerveza Ámbar**: categoría **Publicidad / Comercial**, vídeo MP4 directo desde Cloudflare R2 con controles personalizados y galería de 16 stills con lightbox; créditos ES/FR/EN y bloque preparado para más cargos.
- **Richard Gere — ONU-Hábitat**: categoría **Branded Content / Publicidad**, modal nativo con vídeo desde R2 y crédito base «Director de fotografía: Nicolás Melo»; incluye `VideoObject` JSON-LD con `contentUrl` de R2.
- **Savida**: categoría **Branded Content / Publicidad**, modal nativo con vídeo vertical desde R2 y crédito base «Director de fotografía: Nicolás Melo»; incluye `VideoObject` JSON-LD con `contentUrl` de R2.
- **Melo's — Micro documental**: categoría **Branded Content / Publicidad**, modal nativo con vídeo desde R2 y crédito base «Director de fotografía: Nicolás Melo»; incluye `VideoObject` JSON-LD con `contentUrl` de R2.
- Los créditos están en `.music-credits__grid` (dos columnas en escritorio, una en móvil) y `.music-credits__notes`. Los rótulos de función y las notas se traducen en ES/FR/EN con claves `credit.*`; los nombres propios, cargos de marca y títulos de obra se mantienen.
- Los enlaces de vuelta de Infama, Expiación, A Rececho, Haerentia, La Cita, La Silla Vacía y Noche no te vayas apuntan a `narrativa.html`; los de Míniver, No es la vida que esperabas — Rodricc, Esta noche — Carolina Donati y Brooks Neria — Telluride, a `musica.html`, y los de Richard Gere — ONU-Hábitat, Savida, Melo's — Micro documental, Scarlette Bonnie, Dani Novoa — Fashion Film, Cerveza Patanel y Cerveza Ámbar, a `branded-content.html`.
- Los títulos visibles de proyecto y de modal no usan guiones bajos. Los identificadores originales de YouTube y el handle de Script de La Silla se conservan tal cual.

## Contacto y contenido provisional

- **Contacto**: email `nicolasignacio.melo@gmail.com` con botón de copiar (Clipboard API con fallback a `execCommand`), teléfono `686302370` (`tel:+34686302370`), Instagram `@soyelmelo_` y LinkedIn. Los datos están en `contacto.html` y en el pie; el CTA del home enlaza a `contacto.html`.
- **Sobre mí**: la bio con imagen está integrada dentro de `contacto.html` (sección `#sobre-mi`), antes de los datos de contacto. El antiguo `sobre-mi.html` redirige a esa sección.
- **Vimeo**: no había ningún enlace a Vimeo en el código, así que no se ha inventado; se añadirá cuando exista la URL.
- **Textos de las fichas**: títulos, roles, fichas técnicas, briefs y decisiones visuales son borradores editables. La ficha técnica usa `Digital · 16:9 · Color` como valor provisional.
- **CNAME y .nojekyll**: deben permanecer en la raíz con ese nombre.

## Formulario de contacto

- El formulario de `contacto.html` envía los mensajes mediante `fetch` a `https://formsubmit.co/ajax/nicolasignacio.melo@gmail.com`, sin backend propio y sin `mailto:` en el formulario.
- Campos: nombre, email y mensaje obligatorios; tipo de proyecto y fechas/localización opcionales; casilla de privacidad obligatoria y no premarcada.
- Envía los campos `name`, `email`, `message`, `project_type` y `dates_location` (estos dos opcionales), además de `_subject`, `_captcha=false` y un `_honey` oculto.
- La primera vez que se use, FormSubmit envía a `nicolasignacio.melo@gmail.com` un correo de activación; hay que abrir el enlace de ese correo para que los mensajes siguientes se entreguen. El correo de activación no se activa desde el repositorio.
- Los estados de carga, éxito y error se muestran en la propia página y están traducidos en ES/FR/EN.
- FormSubmit no añade cookies. El formulario no almacena los datos en una base de datos propia.

## Brief de proyecto (EmailJS + PDF en R2)

- **URL:** https://nicomelo.com/brief.html
- La página lleva `meta robots="noindex, nofollow"`, no está en el menú principal ni en `sitemap.xml`, y se accede desde las tarjetas de Contacto. Mantiene cabecera sólida y footer. La antigua URL `brief-9f3k2x.html` redirige a `brief.html`.
- Archivos: `brief.html`, `brief-9f3k2x.html` (redirección legacy) y `assets/brief-form.js`.
- El formulario genera un PDF en el cliente con jsPDF. El PDF usa Helvetica estándar, texto nativo, compresión y no incrusta imágenes ni capturas; las referencias se incluyen como texto. En la prueba de humo ocupó unos 4 KB y una página A4.
- Al enviar, el PDF se sube con `fetch` a `BRIEF_UPLOAD_URL` (`https://brief-uploader.nicolasignacio-melo.workers.dev`, Worker de Cloudflare) y la URL pública devuelta viaja en `brief_pdf_url`. El botón «Descargar PDF» sigue disponible para una copia local opcional y no depende de la subida.
- Campos obligatorios: nombre y empresa, email, tipo de proyecto, descripción, referencias, fechas, localización y política de privacidad. El presupuesto es opcional y el honeypot es `_gotcha`.
- El envío a EmailJS no adjunta PDF: envía `summary` (resumen breve), `brief_text` (todos los campos ordenados) y `brief_pdf_url` (enlace al PDF en R2). Si falla la subida del PDF, el formulario muestra un error y no envía el brief.

### Configurar EmailJS

1. Crear una cuenta en https://www.emailjs.com y abrir **Email Services → Add New Service → Gmail**. Conectar la cuenta de Gmail y copiar el **Service ID**.
2. Abrir **Email Templates → Create New Template**. Copiar el **Template ID**. Configurar:
   - **To Email:** `nicolasignacio.melo@gmail.com`
   - **Subject:** `{{subject}}`
   - **Reply To:** `{{from_email}}`
   - **Body:** `{{brief_text}}` (texto completo) y `PDF: {{brief_pdf_url}}` (enlace al PDF en R2). También se envía `{{summary}}` como resumen breve y `{{from_email}}` para Reply To.
3. Copiar la **Public Key** desde **Account → General**.
4. Las credenciales de EmailJS (`SERVICE_ID`, `TEMPLATE_ID` y `PUBLIC_KEY`) están configuradas en `assets/brief-form.js`. La public key es pública por diseño; no hay claves privadas en el repositorio.
5. Probar el formulario. El botón no envía si faltan claves: mostrará el aviso de configuración pendiente.

### Configurar el Worker de subida en Cloudflare

`assets/brief-form.js` usa `BRIEF_UPLOAD_URL = "https://brief-uploader.nicolasignacio-melo.workers.dev"`. El Worker ya está desplegado con el binding `TU_BUCKET` al bucket R2 `webnicomelo`; la URL debe seguir coincidiendo con la del formulario.

1. El Worker usa el bucket R2 `webnicomelo`, con acceso público mediante `r2.dev` o un dominio público de Cloudflare. En el ejemplo, la URL pública del bucket es `https://pub-51c9199f03a24ca8a08aa63f84f72d41.r2.dev`.
2. El Worker desplegado usa el binding `TU_BUCKET` y la variable `PUBLIC_BUCKET_URL` con la URL pública del bucket.
3. El Worker está desplegado en `https://brief-uploader.nicolasignacio-melo.workers.dev` y acepta el POST en la raíz. Esta URL debe coincidir con `BRIEF_UPLOAD_URL` en `assets/brief-form.js`.
4. El Worker acepta `multipart/form-data` con el campo `file`, valida que sea un PDF y que no supere 500 KB, guarda el archivo en `briefs/brief-<uuid>.pdf` y devuelve `{ "url": "..." }`.

Código mínimo del Worker:

```js
export default {
  async fetch(request, env) {
    const allowedOrigin = "https://nicomelo.com";
    const cors = {
      "Access-Control-Allow-Origin": allowedOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return Response.json({ error: "Not found" }, { status: 404, headers: cors });
    }
    if (request.headers.get("Origin") !== allowedOrigin) {
      return Response.json({ error: "Forbidden" }, { status: 403, headers: cors });
    }

    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return Response.json({ error: "Expected multipart/form-data" }, { status: 415, headers: cors });
    }

    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.type !== "application/pdf") {
      return Response.json({ error: "Missing PDF" }, { status: 400, headers: cors });
    }
    if (file.size > 500 * 1024) {
      return Response.json({ error: "PDF too large" }, { status: 413, headers: cors });
    }

    const key = `briefs/brief-${crypto.randomUUID()}.pdf`;
    await env.TU_BUCKET.put(key, await file.arrayBuffer(), {
      httpMetadata: {
        contentType: "application/pdf",
        contentDisposition: 'inline; filename="brief.pdf"',
        cacheControl: "public, max-age=31536000, immutable"
      }
    });

    const base = env.PUBLIC_BUCKET_URL.replace(/\/$/, "");
    return Response.json({ url: `${base}/${key}` }, { headers: cors });
  }
};
```

`wrangler.toml` mínimo:

```toml
name = "brief-uploader"
main = "src/index.js"
compatibility_date = "2026-12-31"

[[r2_buckets]]
binding = "TU_BUCKET"
bucket_name = "webnicomelo"

[vars]
PUBLIC_BUCKET_URL = "https://pub-51c9199f03a24ca8a08aa63f84f72d41.r2.dev"
```

Después: `npx wrangler deploy`. La comprobación de `Origin` no sustituye a una autenticación; si el Worker se usa masivamente, conviene añadir un token o Turnstile y una política de retención en R2. Las URLs de los PDFs son públicas y contienen un UUID aleatorio.

**Plan de EmailJS:** el envío es solo texto y un enlace, sin adjuntos, así que el plan gratuito es suficiente. La cuenta gratuita limita cada petición a 50 KB y permite 200 peticiones al mes; el brief de texto y la URL quedan muy por debajo.

**Privacidad:** la política de privacidad recoge el formulario de brief, EmailJS, la subida del PDF a Cloudflare R2 y el envío del enlace en el correo, además de FormSubmit para el formulario de contacto. La página sigue siendo noindex y no está en el menú principal ni en el sitemap, pero `README.md` también se sirve públicamente en GitHub Pages.

## Instagram en la Home
- La sección aparece después del CTA «Hablemos / Rodemos» y antes del footer. Tiene la etiqueta pequeña «Últimas publicaciones», un carrusel horizontal de 7 imágenes con `scroll-snap`, botones «‹ / ›», contador `01 / 07`, soporte de teclado (flechas izquierda/derecha, Inicio y Fin) y el enlace «Ver más en Instagram».
- El carrusel muestra 3 tarjetas a la vez en escritorio, 2 en tablet y 1 con un ligero asomo de la siguiente en móvil. Las tarjetas tienen proporción 4:5, sin autoplay. Los botones y el contador se actualizan al deslizar; el contador indica la primera publicación visible y `prefers-reduced-motion` desactiva el desplazamiento suave.
- Las siete imágenes se sustituyen manualmente en `assets/instagram/instagram-2026-01.jpg` … `instagram-2026-07.jpg`; no hay Action, API, tokens ni feed dinámico. Si una imagen no existe o falla, se usa el fallback NM. No se usan iframes, scripts ni recursos de Instagram/Meta. Las tarjetas enlazan al perfil y se abren fuera del sitio con `rel="noopener noreferrer"`; el CTA superior apunta a `https://www.instagram.com/soyelmelo_/`.
- `assets/instagram/instagram-placeholder.jpg` es el fallback NM. HTML y JS lo usan solo cuando una imagen no existe o falla la carga; si las siete existen, el fallback no se activa. La carpeta incluye una nota breve en `assets/instagram/README.md`.
- El `alt` genérico y traducido es «Publicación de Instagram de Nicolás Melo» / «Publication Instagram de Nicolás Melo» / «Instagram post by Nicolás Melo» mediante `instagram.alt` en `assets/app.js`. Si quieres descripciones por imagen, crea claves `instagram.alt1`…`instagram.alt7` y cambia cada atributo.
- El handle correcto en todo el sitio es `@soyelmelo_`; se usa en el footer, en `contacto.html`, en el CTA de la sección y en el `sameAs` del JSON-LD `Person`.

## Editar textos y traducciones

Los textos visibles llevan `data-i18n="clave"` (o `data-i18n-aria-label` / `data-i18n-alt`) y las traducciones están en el objeto `I18N` de `assets/app.js`, con las claves `es`, `fr` y `en`. Para cambiar un texto, edita las tres versiones; para añadir uno nuevo, añade el atributo en el HTML y la clave en los tres idiomas. El título, la meta description, Open Graph, el `locale`, las Twitter Cards y el `lang` del documento se actualizan al cambiar de idioma según `data-page` (`home`, `showreel`, `narrativa`, `music`, `branded`, `patanel`, `richardgere`, `savida`, `melos`, `legalnotice`, `privacy`, `cookies`, `contact`, `miniver`, `rodricc`, `estanoche`, `brooksneria`, `infama`, `expiacion`, `rececho`, `haerentia`, `lacita`, `lasillavacia`, `nochentevayas`, `scarlette` o `daninovoa`) en el `<html>`.

El idioma inicial es `fr` o `en` si el navegador lo pide o si es la última elección guardada; en cualquier otro caso es `es`. Las etiquetas `ES` / `FR` / `EN` de la cabecera (y del menú móvil) permiten cambiarlo.

El selector ES/FR/EN es en cliente: hay una sola URL por página. El inglés usa el locale `en_US`. Si en el futuro se quiere SEO multilingüe real, habría que crear versiones estáticas `/fr/` y `/en/` con `hreflang`.

## SEO y rendimiento
- `sitemap.xml` incluye las 27 URLs reales con `lastmod`, y `robots.txt` permite el rastreo y apunta al sitemap. Las redirecciones `publi.html`, `proyectos.html` y `sobre-mi.html` quedan fuera.
- Cada página real tiene `title`, `meta description`, canonical, Open Graph y Twitter Cards únicos; las redirecciones están marcadas con `noindex`.
- Home y Contacto incluyen `Person` JSON-LD con `sameAs` a Instagram, LinkedIn y YouTube. Showreel y las 18 fichas con vídeo incluyen `VideoObject` con el póster, la URL de R2 o el `embedUrl` de YouTube.
- Las imágenes usan pósters JPEG optimizados, `loading="lazy"`, `decoding="async"` y `alt` descriptivo traducido ES/FR/EN. El póster del hero del home se precarga con `fetchpriority="high"`.
- Los vídeos usan `preload="metadata"` y el JS de la página se carga con `defer`. La fuente local Jost ya usa `font-display: swap`.
- Analítica Cloudflare Web Analytics sin cookies y sin píxeles publicitarios.

## Legal, cookies y analítica
- Las páginas legales son `aviso-legal.html`, `politica-privacidad.html` y `politica-cookies.html`; están enlazadas en el footer de las 27 páginas reales y redactadas en español como versión de referencia.
- Las páginas legales no incluyen NIF, DNI ni domicilio. No añadir datos fiscales personales sin indicación expresa.
- La web no usa cookies de análisis ni de terceros. La analítica activa es Cloudflare Web Analytics (Cloudflare, Inc.), con `type='module'`, sin cookies y sin identificadores persistentes; no requiere banner. FormSubmit no añade cookies. La preferencia de idioma se guarda en `localStorage` (`nm-lang`), no en una cookie.
- El contacto incluye email, teléfono, redes sociales y un formulario con FormSubmit. La casilla «He leído y acepto la política de privacidad» no está premarcada y enlaza a `politica-privacidad.html`. El tratamiento (finalidad, base jurídica y proveedor) está documentado en la política de privacidad.
- **Cloudflare Web Analytics (activo, sin cookies, sin banner)**: instalado con el token `d313039e20374446ac3fe36c6a2b6806` en las 27 páginas reales, justo antes de `</body>`:
  ```html
  <!-- Cloudflare Web Analytics -->
  <script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "d313039e20374446ac3fe36c6a2b6806"}'></script>
  <!-- End Cloudflare Web Analytics -->
  ```
- Plausible ya no está activo: su script se ha retirado de las 27 páginas y no se carga en las redirecciones legacy.
- **Umami (alternativa futura, sin cookies, sin banner)**: añadir una línea equivalente con el ID del sitio; también puede autoalojarse:
  ```html
  <script defer src="https://cloud.umami.is/script.js" data-website-id="UUID_DEL_SITIO" data-domains="nicomelo.com"></script>
  ```
- **GA4 (no activo; requiere consentimiento previo y banner)**: no debe activarse sin un CMP/bloqueo previo y sin actualizar la política de cookies y de privacidad. Ejemplo de carga (solo tras consentimiento):
  ```html
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>
  ```
- La analítica activa es Cloudflare Web Analytics. Si se cambia o se añade otra, hay que actualizar la base jurídica y el plazo de conservación en `politica-privacidad.html`, y reflejar el proveedor y las cookies (o su ausencia) en `politica-cookies.html`. No se ha añadido GA4.

## Accesibilidad y movimiento reducido

- `prefers-reduced-motion`: no se inicia el vídeo (queda el poster), se desactivan animaciones y scroll suave.
- El modal reproductor (donde existe) y el menú móvil atrapan el foco, se cierran con Escape y devuelven el foco al elemento que los abrió.
- Cada página tiene un único `h1`; la navegación marca la página activa con `aria-current="page"`.
- En las fichas con modal de YouTube, los controles son botones nativos con `aria-label` traducidos, la barra de progreso es un `input[type=range]` y el iframe queda fuera del recorrido de teclado; el enlace de play abre YouTube si no hay JavaScript. Showreel, Haerentia, La Cita, La Silla Vacía, Noche no te vayas, Cerveza Patanel y las dos fichas de Publicidad usan los controles nativos de `<video>`. A Rececho, Míniver y Rodricc usan el iframe estándar de YouTube. Las nuevas fichas de Branded Content usan el modal nativo con controles propios. Cerveza Ámbar usa un reproductor inline con controles propios y galería con lightbox accesible.
- Enlace «Saltar al contenido», `aria-label` en navegación, selector de idioma, botón de menú, modal y botón de copiar; foco visible; imágenes con `alt` descriptivo traducido; las tarjetas de proyecto muestran su título/categoría al recibir foco o en dispositivos sin hover.

## Probar en local

```bash
cd /home/nmelo/portfolio-nicomelo
python3 -m http.server 8080
```

Abre <http://localhost:8080>. No hay paso de compilación.

## Publicar en GitHub Pages

El repositorio ya existe: `nicolasignaciomelo/nicomelo-portfolio`, rama `main`. Para publicar cambios:

```bash
cd /home/nmelo/portfolio-nicomelo
git add -A
git commit -m "Rediseño del home"
git push origin main
```

Si alguna vez hay que recrearlo desde cero:

```bash
gh repo create nicomelo-portfolio --public --source=. --remote=origin --push
```

Activa Pages en la rama `main`, desde la raíz `/`:

```bash
gh api --method PUT repos/nicolasignaciomelo/nicomelo-portfolio/pages \
  -f "source[branch]=main" \
  -f "source[path]=/" \
  -f "cname=nicomelo.com"
```

Comprueba el estado de la publicación (y lanza una compilación si hace falta):

```bash
gh api repos/nicolasignaciomelo/nicomelo-portfolio/pages
gh api --method POST repos/nicolasignaciomelo/nicomelo-portfolio/pages/builds
```

Para forzar HTTPS cuando el certificado esté emitido:

```bash
gh api --method PUT repos/nicolasignaciomelo/nicomelo-portfolio/pages -F https_enforced=true
```

La URL de Pages es `https://nicolasignaciomelo.github.io/nicomelo-portfolio/`; el dominio `nicomelo.com` se activa con el DNS.

## Registros DNS para `nicomelo.com`

En el registrador del dominio, crea estos registros:

| Tipo | Nombre / Host | Valor |
| --- | --- | --- |
| A | `@` (dominio raíz) | `185.199.108.153` |
| A | `@` (dominio raíz) | `185.199.109.153` |
| A | `@` (dominio raíz) | `185.199.110.153` |
| A | `@` (dominio raíz) | `185.199.111.153` |
| CNAME | `www` | `nicolasignaciomelo.github.io` |

Opcionalmente, añade los registros IPv6:

| Tipo | Nombre / Host | Valor |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

Notas:

- El dominio raíz (`@`) usa registros `A`/`AAAA`, no `CNAME`.
- Si el registrador permite `ALIAS`/`ANAME` para el dominio raíz, también puede apuntar a `nicolasignaciomelo.github.io`; no combines `ALIAS` con los `A` anteriores.
- Elimina cualquier otro `A`, `AAAA` o `CNAME` previo para `@` y `www` que apunte a otro alojamiento.
- El archivo `CNAME` del repositorio ya contiene `nicomelo.com`; no es un registro DNS y no se toca.
- Tras propagar el DNS, GitHub Pages emite el certificado HTTPS. El estado se ve en <https://github.com/nicolasignaciomelo/nicomelo-portfolio/settings/pages>.
