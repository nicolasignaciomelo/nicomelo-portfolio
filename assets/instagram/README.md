# Imágenes de Instagram

Las seis imágenes del carrusel y `instagram-feed.json` se actualizan automáticamente mediante la GitHub Action `.github/workflows/update-instagram.yml`.

- Las imágenes se guardan como `instagram-01.jpg` … `instagram-06.jpg`, en JPEG cuadrado de 1080 × 1080 px.
- `instagram-feed.json` contiene los enlaces permanentes de las publicaciones y la versión del feed que usa el carrusel.
- `instagram-placeholder.jpg` es el monograma NM de respaldo: HTML y JS solo lo usan si una imagen no existe o falla la carga.

Si sustituyes una imagen manualmente, la siguiente ejecución de la Action la sobrescribirá. Para ejecutar la actualización a mano, lanza el workflow **Update Instagram feed** con `workflow_dispatch`.

La configuración completa de Meta, secretos y renovación del token está en el README raíz.
