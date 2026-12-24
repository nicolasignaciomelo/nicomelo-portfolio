# nicomelo.com — portafolio de Nicolás Ignacio Melo

Sitio estático para la candidatura al INSAS (Bruselas) y para presentar el trabajo de Nicolás Ignacio Melo: narrativa, comerciales y branded content, con hero reel-first, CV y contacto.

- Sin dependencias ni build: todo el CSS y el JS viven en `index.html`.
- Hero con el reel de YouTube en 16:9: portada y botón de reproducción propios; el iframe se carga al pulsar y no lleva capas superpuestas que tapen los controles.
- Cambio de idioma ES / FR en la cabecera; se recuerda en `localStorage` y se actualiza `<html lang>`.
- Trabajos con filtros Todo / Narrativa / Comerciales / Branded Content y tarjetas con rol, ficha técnica, reto/brief y decisión visual.
- Email con copiar al portapapeles, teléfono e Instagram / LinkedIn en «CV / Contacto» y en el pie.
- Vídeos mediante YouTube / Vimeo; no hay archivos MP4 locales.
- Listo para GitHub Pages con dominio propio (`CNAME` = `nicomelo.com`).

## Contenido del repositorio

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Toda la web: contenido, estilos, traducciones y lógica del selector de idioma. |
| `Nicolas-Melo-CV.pdf` | Resumen profesional descargable desde la sección «CV / Contacto». |
| `CNAME` | Dominio personalizado de GitHub Pages. **No lo borres.** |
| `.nojekyll` | Evita el procesado de Jekyll en GitHub Pages. **No lo borres.** |
| `README.md` | Estas notas. |

## Editar textos y traducciones

Los textos visibles llevan `data-i18n="clave"` y las traducciones están en el objeto `I18N` al final de `index.html`, con las claves `es` y `fr`. Para cambiar un texto, edita las dos versiones; para añadir un texto nuevo, añade el atributo en el HTML y la clave en ambos idiomas.

El idioma inicial es `fr` si el navegador lo pide o si es la última elección guardada; en cualquier otro caso es `es`. Las etiquetas `ES` / `FR` de la cabecera permiten cambiarlo.

## El reel del hero

El iframe apunta a `https://www.youtube-nocookie.com/embed/Z9Kmcygf31g?rel=0&modestbranding=1`. La portada es la miniatura de YouTube (`https://i.ytimg.com/vi/Z9Kmcygf31g/maxresdefault.jpg`) y el botón `.reel__facade` sustituye la portada por el iframe al pulsar.

Para cambiar de vídeo, actualiza:

- el `data-embed` de `#reel`,
- el `src` del iframe dentro de su `<noscript>`,
- la URL de `img.reel__poster`.

No pongas overlays ni `pointer-events` sobre el iframe: el CSS solo le da la proporción 16:9 y el borde redondeado para no romper los controles de YouTube.

## Filtros de trabajos

Cada tarjeta es un `<article class="work" data-category="narrativa|comerciales|branded">`. Los botones `.filter[data-filter]` muestran la categoría elegida; `data-filter="all"` muestra todo. Para añadir una tarjeta, duplica una existente, ajusta `data-category`, el chip de categoría (`cat.*`) y añade las claves `w7.*` en los dos idiomas del objeto `I18N`. La categoría de cada tarjeta también se indica con el chip visible.

## Añadir vídeos (Vimeo / YouTube)

Cada `<div class="embed">…</div>` es un marcador de posición con la proporción 16:9. Para publicar una pieza, sustituye el bloque completo por un iframe:

```html
<div class="embed">
  <iframe src="https://player.vimeo.com/video/ID_DEL_VIDEO"
          title="Título de la pieza"
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowfullscreen></iframe>
</div>
```

Para YouTube usa `https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO` como `src`. El contenido del iframe se estira al 16:9 del contenedor, así que no hace falta tocar el CSS.

Hay seis marcadores: dos en Narrativa, dos en Comerciales y dos en Branded Content. Los títulos y los campos de rol, ficha técnica, reto/brief y decisión visual son borradores editables: cámbialos por los textos reales (claves `w1.*`…`w6.*`, `role.director` y `specs.digital` en `I18N`).

## Antes de publicar: contenido provisional

- **Contacto**: el email `nicolasignacio.melo@gmail.com`, el teléfono `686302370` (`tel:+34686302370`), Instagram `@soyelmelo` y LinkedIn están integrados en la sección «CV / Contacto» y en el pie. El botón de copiar correo usa la Clipboard API con fallback a `execCommand`.
- **CV**: `Nicolas-Melo-CV.pdf` es un resumen provisional generado a partir del contenido inicial del sitio (perfil, áreas, trabajos seleccionados y contacto), sin formación ni experiencia inventadas. Todavía menciona el correo antiguo `hola@nicomelo.com`; sustitúyelo por tu CV completo manteniendo el nombre del archivo, o actualiza el enlace `href` si cambias el nombre.
- **Vídeos de las tarjetas**: los seis `.embed` siguen sin URL; hasta entonces se muestran marcadores. El reel del hero sí está embebido.
- **Textos de las tarjetas**: títulos, roles, fichas técnicas, briefs y decisiones visuales son borradores editables. La ficha técnica usa `Digital · 16:9 · Color` como valor provisional.
- **CNAME y .nojekyll**: deben permanecer en la raíz con ese nombre.

## Probar en local

```bash
cd /home/nmelo/portfolio-nicomelo
python3 -m http.server 8080
```

Abre <http://localhost:8080>. No hay paso de compilación.

## Publicar en GitHub Pages

El directorio local se llama `portfolio-nicomelo`, pero el repositorio debe llamarse `nicomelo-portfolio`. Por eso hay que indicar el nombre en `gh repo create`; omitirlo crearía un repositorio llamado `portfolio-nicomelo`.

```bash
cd /home/nmelo/portfolio-nicomelo
git add -A && git commit -m "Add minimal bilingual portfolio for INSAS application"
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

Cuando el certificado esté emitido, puedes forzar HTTPS:

```bash
gh api --method PUT repos/nicolasignaciomelo/nicomelo-portfolio/pages -F https_enforced=true
```

La URL provisional de Pages es `https://nicolasignaciomelo.github.io/nicomelo-portfolio/`; el dominio `nicomelo.com` se activa después de configurar el DNS.

## Registros DNS para `nicomelo.com`

En el registrador del dominio (donde compraste `nicomelo.com`), crea estos registros:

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
