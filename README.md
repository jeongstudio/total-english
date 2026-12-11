# Total English: sitio estático

Copia estática de la home de totalenglish.com.ar, exportada desde Framer. No necesita build: son solo archivos HTML, JS, imágenes y fuentes.

- Solo la home (`/` y `/es/`) y una página de error propia (`404.html`)
- Los archivos que antes servía Framer están en `_fr/`

## Publicar en Cloudflare (gratis)

Se publica como un Worker de Cloudflare que solo sirve archivos estáticos (así funciona ahora Cloudflare Pages). La configuración está en `wrangler.jsonc` y `.assetsignore` deja afuera los archivos que no son del sitio.

```bash
npx wrangler login
npx wrangler deploy
```

Dirección de prueba: https://total-english.totalenglish-site.workers.dev

### Conectar el dominio (todavía no hecho)

1. En Cloudflare: **Workers & Pages → total-english → Settings → Domains & Routes → Add → Custom domain**, y agregá `totalenglish.com.ar` y `www.totalenglish.com.ar`.
2. Si Cloudflare avisa que ya existen registros para el dominio (los que apuntan a Framer), borrá solo esos registros A/CNAME. **No toques los registros MX ni TXT** del correo (Titan).
3. Recién cuando el sitio ande en el dominio, cancelá el plan de Framer y desconectá el dominio ahí.

## Editar

Los textos están en los `index.html` de cada página. Si todavía tenés Framer activo y querés volver a exportar:

```bash
python3 tools/mirror.py "$PWD"
```
