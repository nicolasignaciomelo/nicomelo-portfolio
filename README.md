# nicomelo.com — Nico Melo · Director de Fotografía

Portafolio estático de Nico Melo, director de fotografía. Home cinematográfica minimalista en blanco y negro con reel a pantalla completa, últimos trabajos, sobre mí y contacto. Incluye una página aparte con las fichas detalladas de los proyectos.

- Sin build y sin librerías externas: el CSS, el JS, la fuente y el vídeo viven en `assets/`.
- Selector ES / FR persistente en `localStorage` (`nm-lang`); actualiza textos, navegación, `<html lang>`, título y metadatos.
- Hero `100vh` con loop local del showreel, botón de pausa/reanudar, modal para el reel completo con audio e indicador de scroll.
- Grid de últimos trabajos con placeholders B/N y hover con título/categoría.
- Contacto con email y copiar al portapapeles, teléfono, Instagram y LinkedIn.
- Listo para GitHub Pages con dominio propio (`CNAME` = `nicomelo.com`).

## Contenido del repositorio

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Home: hero, últimos trabajos, sobre mí, CTA de contacto, footer, modal del reel y menú móvil. |
| `proyectos.html` | Fichas detalladas de los proyectos (filtros, rol, ficha técnica, brief y decisión visual). Se conserva para irla rellenando. |
| `assets/styles.css` | Estilos compartidos por las dos páginas. |
| `assets/app.js` | Traducciones ES/FR, idioma persistente, menú móvil, vídeo, modal, filtros y copiar email. |
| `assets/fonts/jost-latin-wght-normal.woff2` | Jost variable 300–700 servida en local. |
| `assets/fonts/OFL.txt` | Licencia SIL Open Font License de Jost. |
| `assets/showreel.mp4` | Loop del hero: 12 s, 1080p, H.264, sin audio, `faststart` (~752 KB). |
| `assets/showreel-poster.jpg` | Poster local del vídeo (fotograma del reel). |
| `assets/projects/w1.svg`…`w6.svg` | Seis placeholders gráficos B/N para las tarjetas del home. |
| `Nicolas-Melo-CV.pdf` | CV descargable desde «Sobre mí». |
| `CNAME` | Dominio personalizado de GitHub Pages. **No lo borres.** |
| `.nojekyll` | Evita el procesado de Jekyll en GitHub Pages. **No lo borres.** |

## Home y anclas

- `#showreel`: hero a pantalla completa con el vídeo de fondo.
- `#proyectos` (y alias `#trabajos`): «Últimos trabajos».
- `#sobre-mi`: texto de perfil y bloque de CV.
- `#contacto`: CTA gigante `HABLEMOS` / `PARLONS-EN` + datos de contacto. El CTA enlaza a `#contacto-datos`, dentro de la misma sección.
- La cabecera es fija y transparente sobre el hero; al hacer scroll gana fondo oscuro. En móvil se abre un menú a pantalla completa con las mismas anclas y el selector de idioma.

## Reel y vídeo

El loop del hero está hecho a partir del reel de YouTube `Z9Kmcygf31g` (74 s): concretamente el tramo 54–66 s, sin audio y re-codificado a 1080p. El resultado es `assets/showreel.mp4` (12 s, H.264, ~752 KB, `faststart`). El poster es un fotograma extraído del mismo tramo.

- El vídeo tiene `muted`, `loop`, `playsinline`, `preload="metadata"` y `poster`. El autoplay se inicia por JavaScript para poder respetar `prefers-reduced-motion`: con movimiento reducido queda el poster y el botón permite reproducirlo manualmente.
- El botón `PAUSAR VÍDEO` / `REANUDAR VÍDEO` controla el loop.
- `VER REEL COMPLETO` abre un modal con el reel completo de 74 s en YouTube **con audio**; sin JavaScript, el enlace abre YouTube en otra pestaña. El modal pausa el loop de fondo y lo reanuda al cerrarse si estaba reproduciéndose.
- Para regenerar el loop:
  ```bash
  ffmpeg -ss 54 -t 12 -i reel-source.mp4 -an -c:v libx264 -preset slow -crf 24 \
    -profile:v high -level 4.1 -pix_fmt yuv420p -movflags +faststart \
    -vf "scale=1920:1080:flags=lanczos" assets/showreel.mp4
  ```
- Si cambias de reel, actualiza el `href`/`target` de `[data-reel-open]`, la URL del iframe del modal en `assets/app.js` y el enlace «Abrir en YouTube» del modal, además de `assets/showreel.mp4` y `assets/showreel-poster.jpg`.

## Proyectos y placeholders

- Las seis tarjetas de `index.html` usan los títulos y categorías actuales (Narrativa, Comerciales, Branded Content), sin enlaces reales todavía.
- Para activar una tarjeta: sustituye `assets/projects/wN.svg` por la imagen definitiva (ideal 4:5), cambia `href="#"` por la URL del proyecto o vídeo, elimina `aria-disabled="true"` y añade un texto alternativo en el `alt` de la imagen (ahora está vacío porque es decorativa).
- El clic de las tarjetas con `href="#"` se cancela desde `assets/app.js` para que los placeholders no salten al inicio.
- `proyectos.html` conserva la parrilla detallada con filtros Todo / Narrativa / Comerciales / Branded Content y los campos rol, ficha técnica, reto/brief y decisión visual. Los vídeos de esa página siguen siendo marcadores `.embed` 16:9; para publicar uno, sustituye el bloque `.embed` por un iframe de Vimeo o YouTube:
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

## Contacto y contenido provisional

- **Contacto**: email `nicolasignacio.melo@gmail.com` con botón de copiar (Clipboard API con fallback a `execCommand`), teléfono `686302370` (`tel:+34686302370`), Instagram `@soyelmelo` y LinkedIn. Están en la sección `#contacto` y en el pie.
- **Vimeo**: no había ningún enlace a Vimeo en el código, así que no se ha inventado; se añadirá cuando exista la URL.
- **CV**: `Nicolas-Melo-CV.pdf` es un resumen provisional y sigue mencionando el correo antiguo `hola@nicomelo.com`. Sustitúyelo por el CV completo manteniendo el nombre del archivo, o actualiza el enlace `href` si cambias el nombre.
- **Textos de las fichas**: títulos, roles, fichas técnicas, briefs y decisiones visuales son borradores editables. La ficha técnica usa `Digital · 16:9 · Color` como valor provisional.
- **CNAME y .nojekyll**: deben permanecer en la raíz con ese nombre.

## Editar textos y traducciones

Los textos visibles llevan `data-i18n="clave"` (o `data-i18n-aria-label`) y las traducciones están en el objeto `I18N` de `assets/app.js`, con las claves `es` y `fr`. Para cambiar un texto, edita las dos versiones; para añadir uno nuevo, añade el atributo en el HTML y la clave en ambos idiomas. El título y la meta description se eligen según `data-page` (`home` o `projects`) en el `<html>`.

El idioma inicial es `fr` si el navegador lo pide o si es la última elección guardada; en cualquier otro caso es `es`. Las etiquetas `ES` / `FR` de la cabecera (y del menú móvil) permiten cambiarlo.

## Accesibilidad y movimiento reducido

- `prefers-reduced-motion`: no se inicia el vídeo (queda el poster), se desactivan animaciones y scroll suave.
- El modal del reel y el menú móvil atrapan el foco, se cierran con Escape y devuelven el foco al elemento que los abrió.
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
