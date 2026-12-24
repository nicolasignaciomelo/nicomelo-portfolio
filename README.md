# nicomelo.com — portafolio de Nicolás Ignacio Melo

Sitio estático para la candidatura al INSAS (Bruselas) y para presentar el trabajo de Nicolás Ignacio Melo: narrativa y documental, estudios de luz, piezas comerciales y musicales, CV y contacto.

- Sin dependencias, sin build y sin peticiones externas: el CSS y el JS viven en `index.html`.
- Cambio de idioma ES / FR en la cabecera; se recuerda en `localStorage` y se actualiza `<html lang>`.
- Vídeos mediante iframes de Vimeo o YouTube; no hay archivos MP4 locales.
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

Hay seis marcadores: dos en Narrativa/Documental, dos en Estudios de luz y dos en Comercial/Música. Los títulos, metadatos y descripciones de las piezas son borradores editables: cámbialos por los títulos reales.

## Antes de publicar: contenido provisional

- **Correo**: `hola@nicomelo.com` aparece en el `mailto:`, en el texto del enlace, en el PDF y en el README. Sustitúyelo por tu correo real (o confirma que ese es el correcto).
- **CV**: `Nicolas-Melo-CV.pdf` es un resumen provisional generado a partir del contenido del sitio (perfil, áreas, trabajos seleccionados y contacto), sin formación ni experiencia inventadas. Sustitúyelo por tu CV completo manteniendo el nombre del archivo, o actualiza el enlace `href` si cambias el nombre.
- **Vídeos**: los seis iframes siguen sin URL; hasta entonces se muestran marcadores.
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
