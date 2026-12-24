# nicomelo.com — Nico Melo · Director de Fotografía

Portafolio estático multipágina de Nico Melo, director de fotografía. Home cinematográfica minimalista en blanco y negro con reel en bucle, últimos proyectos, CTA y footer; Showreel, Proyectos, Música, Sobre mí/CV y Contacto tienen páginas propias. Incluye fichas específicas para «Míniver — Noche Abismal» e «INFAMA_SHORT FILM».

- Sin build ni dependencias de npm: el CSS, el JS, la fuente, los posters y el loop viven en `assets/`. La API de IFrame de YouTube solo se carga al pulsar play.
- Selector ES / FR persistente en `localStorage` (`nm-lang`); actualiza textos, navegación, `<html lang>`, título y metadatos.
- Navegación multipágina real: `index.html`, `showreel.html`, `proyectos.html`, `musica.html`, `sobre-mi.html`, `contacto.html` y las fichas `miniver-noche-abismal.html` e `infama-short-film.html`.
- Hero `100vh` en el home con loop local del showreel, botón de pausa/reanudar y botón `SCROLL` (sin monograma).
- El reel completo se ve en `showreel.html` con el reproductor cinematográfico compartido.
- Las fichas de Míniver e INFAMA_SHORT FILM concentran el vídeo y los créditos; en el home solo hay tarjetas que enlazan a ellas.
- Reproductor cinematográfico compartido para el reel completo y los videoclips: modal oscuro, controles propios, sin chrome ni recomendaciones de YouTube.
- Grid de últimos trabajos con placeholders B/N y hover con título/categoría.
- Contacto con email y copiar al portapapeles, teléfono, Instagram y LinkedIn.
- Listo para GitHub Pages con dominio propio (`CNAME` = `nicomelo.com`).

## Contenido del repositorio

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Home: hero con loop, últimos proyectos (con tarjetas destacadas de Míniver e INFAMA_SHORT FILM), CTA y footer. |
| `showreel.html` | Página del showreel: póster y apertura del reel completo con el reproductor compartido. |
| `proyectos.html` | Fichas detalladas y filtrables (Narrativa, Comerciales, Branded Content, Música). Incluye las tarjetas destacadas de Míniver e INFAMA_SHORT FILM enlazadas a sus fichas. |
| `musica.html` | Página de música: listado de proyectos musicales; la tarjeta de Míniver enlaza a su ficha. |
| `sobre-mi.html` | Perfil y bloque de CV. |
| `contacto.html` | Datos de contacto y copiado del email. |
| `miniver-noche-abismal.html` | Ficha del proyecto: reproductor y créditos completos de Míniver — Noche Abismal. |
| `infama-short-film.html` | Ficha del cortometraje INFAMA_SHORT FILM: reproductor y créditos completos. Título tomado de YouTube oEmbed. |
| `assets/styles.css` | Estilos compartidos por todas las páginas. |
| `assets/app.js` | Traducciones ES/FR, idioma persistente, menú móvil, vídeo, reproductor de YouTube, filtros, copiar email y SCROLL. |
| `assets/fonts/jost-latin-wght-normal.woff2` | Jost variable 300–700 servida en local. |
| `assets/fonts/OFL.txt` | Licencia SIL Open Font License de Jost. |
| `assets/showreel.mp4` | Loop del hero: 12 s, 1080p, H.264, sin audio, `faststart` (~752 KB). |
| `assets/showreel-poster.jpg` | Poster local del vídeo (fotograma del reel). |
| `assets/music/miniver-noche-abismal-poster.jpg` | Poster 16:9 del videoclip «Míniver — Noche Abismal». |
| `assets/narrative/infama-short-film-poster.jpg` | Poster 16:9 del cortometraje INFAMA_SHORT FILM. |
| `assets/projects/w1.svg`…`w6.svg` | Seis placeholders gráficos B/N para las tarjetas del home. |
| `Nicolas-Melo-CV.pdf` | CV descargable desde «Sobre mí». |
| `CNAME` | Dominio personalizado de GitHub Pages. **No lo borres.** |
| `.nojekyll` | Evita el procesado de Jekyll en GitHub Pages. **No lo borres.** |

## Páginas y navegación

- La marca `NICO MELO` de la cabecera (y del menú móvil) enlaza siempre a `index.html`.
- El menú superior enlaza a `showreel.html`, `proyectos.html`, `musica.html`, `sobre-mi.html` y `contacto.html`; la página actual se marca con `aria-current="page"`.
- Ya no hay navegación por anclas. El botón `SCROLL` del hero baja a la sección de proyectos del home mediante JavaScript.
- El home solo contiene: hero con showreel, últimos proyectos (tarjetas), CTA `HABLEMOS / RODEMOS` (FR `PARLONS / TOURNONS`) y footer.
- Las tarjetas de Míniver en Home, Proyectos y Música enlazan a `miniver-noche-abismal.html`; las de INFAMA_SHORT FILM en Home y Proyectos enlazan a `infama-short-film.html`.

## Reel y vídeo

El loop del hero está hecho a partir del reel de YouTube `Z9Kmcygf31g` (74 s): concretamente el tramo 54–66 s, sin audio y re-codificado a 1080p. El resultado es `assets/showreel.mp4` (12 s, H.264, ~752 KB, `faststart`). El poster es un fotograma extraído del mismo tramo.

- El vídeo tiene `muted`, `loop`, `playsinline`, `preload="metadata"` y `poster`. El autoplay se inicia por JavaScript para poder respetar `prefers-reduced-motion`: con movimiento reducido queda el poster y el botón permite reproducirlo manualmente.
- El botón `PAUSAR VÍDEO` / `REANUDAR VÍDEO` controla el loop.
- El enlace `VER REEL COMPLETO` del home carga `showreel.html`. En esa página, el póster `.music-poster` abre el modal con el reel completo de 74 s en YouTube **con audio**; sin JavaScript, el enlace abre YouTube en otra pestaña.
- El modal reproductor está en `showreel.html`, `miniver-noche-abismal.html` e `infama-short-film.html`. Al abrirse pausa el loop del home si existe; al cerrarse destruye el player y devuelve el foco.
- Para regenerar el loop:
  ```bash
  ffmpeg -ss 54 -t 12 -i reel-source.mp4 -an -c:v libx264 -preset slow -crf 24 \
    -profile:v high -level 4.1 -pix_fmt yuv420p -movflags +faststart \
    -vf "scale=1920:1080:flags=lanczos" assets/showreel.mp4
  ```
- Si cambias de reel, actualiza en `showreel.html` el enlace `[data-video-open]` (`href`, `data-video-id`, `data-video-title`, `data-video-watch` y `data-video-poster`), además de `assets/showreel.mp4` y `assets/showreel-poster.jpg`.
- El reproductor usa la YouTube IFrame API con `controls=0`, `modestbranding=1`, `rel=0`, `iv_load_policy=3` y controles propios (play/pausa, progreso, tiempo, silencio y pantalla completa). El iframe no se carga hasta el primer play. Al pausar se muestra un poster propio que tapa la interfaz de YouTube; al terminar se tapa la pantalla final con una capa de repetición. Al cerrar el modal se destruye el player.

## Música

- `musica.html` es una página independiente con el listado de música. La tarjeta de Míniver enlaza a la ficha; el Home y Proyectos enlazan también a la misma ficha.
- Primer proyecto: **Míniver — Noche Abismal**, categoría **Música / Videoclip**, vídeo de YouTube `L_secAidxks`.
- El vídeo y los créditos completos están solo en `miniver-noche-abismal.html`. Allí el enlace `.music-poster` lleva `data-video-open`, `data-video-id`, `data-video-title`, `data-video-watch` y `data-video-poster`; el modal compartido usa esos datos.
- Para añadir otro proyecto de música: crea su ficha con el bloque `.music-project` (póster, vídeo y créditos), añade la tarjeta correspondiente en `musica.html` y, si debe aparecer en los listados, en `proyectos.html` y `index.html`; enlaza todos a la nueva ficha. Las fichas usan también el modal mediante `[data-video-open]`.
- Los créditos están en el HTML dentro de `.music-credits__grid` (dos columnas en escritorio, una en móvil) y `.music-credits__notes`. Se mantienen en español también en la versión FR; solo las etiquetas de interfaz (`MÚSICA`/`MUSIQUE`, categoría, `CRÉDITOS`/`CRÉDITS`, controles) se traducen.

## Proyectos y placeholders

- El home conserva las seis tarjetas de placeholder (Narrativa, Comerciales, Branded Content) y añade las tarjetas destacadas de Míniver e INFAMA_SHORT FILM. Las tarjetas de placeholder no tienen enlaces reales todavía.
- Para activar una tarjeta: sustituye `assets/projects/wN.svg` por la imagen definitiva (ideal 4:5), cambia `href="#"` por la URL del proyecto o vídeo, elimina `aria-disabled="true"` y añade un texto alternativo en el `alt` de la imagen (ahora está vacío porque es decorativa).
- El clic de las tarjetas con `href="#"` se cancela desde `assets/app.js` para que los placeholders no salten al inicio.
- `proyectos.html` conserva la parrilla detallada con filtros Todo / Narrativa / Comerciales / Branded Content / Música y los campos rol, ficha técnica, reto/brief y decisión visual. Las tarjetas destacadas de Míniver e INFAMA_SHORT FILM enlazan a sus fichas. Los vídeos de los placeholders siguen siendo marcadores `.embed` 16:9; para publicar uno, sustituye el bloque `.embed` por un iframe de Vimeo o YouTube:
  ```html
  <div class="embed">
    <iframe src="https://player.vimeo.com/video/ID_DEL_VIDEO"
            title="Título de la pieza"
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen></iframe>
  </div>
  ```
  Para YouTube usa `https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO`. El CSS ya mantiene la proporción 16:9.
- Las claves de texto para las fichas son `field.*`, `role.director`, `specs.digital`, `w1.*`…`w6.*`, `filter.*` y `cat.*` dentro de `I18N` en `assets/app.js`.

## Ficha INFAMA_SHORT FILM

- Proyecto de narrativa con vídeo de YouTube `ZFGVkRBtcsc` y título `INFAMA_SHORT FILM` (tal como lo devuelve oEmbed).
- La ficha `infama-short-film.html` contiene el reproductor compartido y los créditos completos; las tarjetas de Home y Proyectos solo enlazan a ella, sin mostrar créditos.
- Los créditos están en `.music-credits__grid` con dos columnas en escritorio y una en móvil, y se mantienen en español en ES y FR. La primera línea es `Director de fotografía: Nicolás Melo`.
- Para añadir otro proyecto de narrativa: crea su ficha con el bloque `.music-project`, añade una tarjeta destacada con `data-category="narrativa"` en `proyectos.html` y, si procede, en `index.html`, y enlaza a la ficha.

## Contacto y contenido provisional

- **Contacto**: email `nicolasignacio.melo@gmail.com` con botón de copiar (Clipboard API con fallback a `execCommand`), teléfono `686302370` (`tel:+34686302370`), Instagram `@soyelmelo` y LinkedIn. Los datos están en `contacto.html` y en el pie; el CTA del home enlaza a `contacto.html`.
- **Vimeo**: no había ningún enlace a Vimeo en el código, así que no se ha inventado; se añadirá cuando exista la URL.
- **CV**: `Nicolas-Melo-CV.pdf` es un resumen provisional generado a partir del contenido del sitio. Sustitúyelo por el CV completo manteniendo el nombre del archivo, o actualiza el enlace `href` si cambias el nombre.
- **Textos de las fichas**: títulos, roles, fichas técnicas, briefs y decisiones visuales son borradores editables. La ficha técnica usa `Digital · 16:9 · Color` como valor provisional.
- **CNAME y .nojekyll**: deben permanecer en la raíz con ese nombre.

## Editar textos y traducciones

Los textos visibles llevan `data-i18n="clave"` (o `data-i18n-aria-label`) y las traducciones están en el objeto `I18N` de `assets/app.js`, con las claves `es` y `fr`. Para cambiar un texto, edita las dos versiones; para añadir uno nuevo, añade el atributo en el HTML y la clave en ambos idiomas. El título y la meta description se eligen según `data-page` (`home`, `showreel`, `projects`, `music`, `about`, `contact`, `miniver` o `infama`) en el `<html>`.

El idioma inicial es `fr` si el navegador lo pide o si es la última elección guardada; en cualquier otro caso es `es`. Las etiquetas `ES` / `FR` de la cabecera (y del menú móvil) permiten cambiarlo.

## Accesibilidad y movimiento reducido

- `prefers-reduced-motion`: no se inicia el vídeo (queda el poster), se desactivan animaciones y scroll suave.
- El modal reproductor y el menú móvil atrapan el foco, se cierran con Escape y devuelven el foco al elemento que los abrió.
- Cada página tiene un único `h1`; la navegación marca la página activa con `aria-current="page"`.
- Los controles del reproductor son botones nativos con `aria-label` traducidos; la barra de progreso es un `input[type=range]`; el iframe de YouTube queda fuera del recorrido de teclado. El enlace de play de cada proyecto es un enlace real a YouTube si no hay JavaScript.
- Enlace «Saltar al contenido», `aria-label` en navegación, selector de idioma, botón de menú, modal y botón de copiar; foco visible; imágenes decorativas con `alt=""`; las tarjetas de proyecto muestran su título/categoría al recibir foco o en dispositivos sin hover.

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
