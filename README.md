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

### Dominio

`totalenglish.com.ar` y `www.totalenglish.com.ar` están conectados como dominios propios del Worker (ver `routes` en `wrangler.jsonc`). Los registros MX y TXT del correo (Titan) no se tocaron.

## Ajustes propios sobre el export de Framer

Están en `_te/enhance.css` y `_te/enhance.js`, y se cargan desde los dos `index.html`:

- Cards de servicios apiladas con scroll en tablet y celular, a 16px de los bordes en celular.
- Animación de entrada igual para el título y el texto de cada sección (las listas de textos están al principio de `enhance.js`; si cambiás un título, actualizalo ahí).
- Testimonios en celular: scroll horizontal manual en lugar de moverse con el scroll de la página.

## Editar

Los textos están en los `index.html` de cada página. Si todavía tenés Framer activo y querés volver a exportar:

```bash
python3 tools/mirror.py "$PWD"
```
