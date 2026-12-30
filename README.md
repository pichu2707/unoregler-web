# unoregler-web

Código de [unoregler.com](https://unoregler.com/), un sitio multilingüe sobre las reglas del juego UNO, con preguntas frecuentes, blog, formulario de contacto y un juego en el navegador. Está hecho con Astro y renderizado en servidor sobre Cloudflare Workers.

La aplicación está en la carpeta [`unoregler-web/`](unoregler-web/).

![Página de inicio en sueco](docs/screenshots/home.webp)

## Capturas

| Inicio en inglés | Juego en línea |
|------------------|----------------|
| ![Página de inicio en inglés](docs/screenshots/home-en.webp) | ![Página del juego](docs/screenshots/play.webp) |

<details>
<summary>Versión móvil</summary>

<img src="docs/screenshots/mobile.webp" alt="Página de inicio en móvil" width="320">

</details>

## Requisitos

- Node.js `18.20.8`, `^20.3.0` o `>=22` (requisito de Astro 5)
- [pnpm](https://pnpm.io/)
- Cuenta de [Resend](https://resend.com/) para el formulario de contacto
- Cuenta de Cloudflare para desplegar

## Instalación

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Si pnpm termina con `ERR_PNPM_IGNORED_BUILDS`, ejecuta `pnpm approve-builds` para autorizar los scripts de `esbuild`, `sharp` y `workerd`.

## Uso

| Comando | Acción |
|---------|--------|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Compila en `dist/` |
| `npx wrangler dev` | Prueba la compilación como Worker |
| `npx wrangler deploy` | Despliega con la configuración de `wrangler.jsonc` |

## Estructura

```text
unoregler-web/
├── src/
│   ├── pages/        # Rutas: sueco en la raíz y una carpeta por idioma
│   ├── components/   # Componentes Astro
│   ├── layouts/      # Plantilla base
│   ├── i18n/         # Textos (ui.ts) y utilidades
│   ├── actions/      # Acción del formulario de contacto
│   └── server/mailer # Envío mediante la API de Resend
├── public/           # Imágenes, PDF de reglas y juego (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Configuración

### Variables de entorno

Crea `unoregler-web/.env` (ignorado por git):

| Variable | Uso |
|----------|-----|
| `RESEND_API_KEY` | Clave de la API de Resend |
| `FROM_EMAIL` | Remitente de los mensajes |
| `TO_EMAIL` | Destinatario de los mensajes |

El código las lee con `import.meta.env`, que Vite resuelve al compilar: deben estar disponibles durante `pnpm build`. La clave puede quedar incluida en `dist/`, así que no publiques esa carpeta.

### Idiomas

El idioma por defecto es el sueco (`sv`), sin prefijo en la URL. Los demás usan prefijo: `br`, `da`, `de`, `en`, `es`, `fi`, `fr`, `gr`, `it`, `nl`, `no` y `pt`. Se configuran en `astro.config.mjs`.

## Notas y limitaciones

- El blog (`/blog`) está escrito como páginas `.astro`.
- `src/i18n/ui.ts` no tiene bloque de textos propio para `no`.
- El sitemap se genera al compilar con `@astrojs/sitemap`.
- No hay tests automatizados.
