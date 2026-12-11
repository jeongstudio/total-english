# Total English: sitio estático

Copia estática de la home de totalenglish.com.ar, exportada desde Framer. No necesita build: son solo archivos HTML, JS, imágenes y fuentes.

- Solo la home (`/` y `/es/`) y una página de error propia (`404.html`)
- Los archivos que antes servía Framer están en `_fr/`

## Publicar en Cloudflare Pages (gratis)

1. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elegí este repo.
2. Framework preset: **None**. Build command: vacío. Output directory: `/`.
3. En el proyecto: **Custom domains** → agregá `totalenglish.com.ar` y `www.totalenglish.com.ar`.
   Como el DNS ya está en Cloudflare, se crean los registros solos.
4. **No toques los registros MX ni TXT** del correo (Titan).
5. Recién cuando el sitio ande en el dominio, cancelá el plan de Framer y desconectá el dominio ahí.

## Editar

Los textos están en los `index.html` de cada página. Si todavía tenés Framer activo y querés volver a exportar:

```bash
python3 tools/mirror.py "$PWD"
```
