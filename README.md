# unoregler-web

**Español** · [Svenska](docs/readme/README.sv.md) · [Norsk](docs/readme/README.no.md) · [Dansk](docs/readme/README.da.md) · [Suomi](docs/readme/README.fi.md) · [English](docs/readme/README.en.md) · [Deutsch](docs/readme/README.de.md) · [Français](docs/readme/README.fr.md) · [Português](docs/readme/README.pt.md) · [Português (Brasil)](docs/readme/README.br.md) · [Italiano](docs/readme/README.it.md) · [Nederlands](docs/readme/README.nl.md) · [Ελληνικά](docs/readme/README.gr.md)

Código de [unoregler.com](https://unoregler.com/), un sitio multilingüe sobre las reglas del juego UNO, con preguntas frecuentes, blog, formulario de contacto y un juego en el navegador. Está hecho con Astro y renderizado en servidor sobre Cloudflare Workers.

La aplicación está en la carpeta [`unoregler-web/`](unoregler-web/).

![Página de inicio en español](docs/screenshots/home-es.webp)

## Capturas

| Inicio en sueco | Inicio en inglés |
|-----------------|------------------|
| ![Página de inicio en sueco](docs/screenshots/home.webp) | ![Página de inicio en inglés](docs/screenshots/home-en.webp) |

| Juego en línea | Aviso de próximos juegos |
|----------------|--------------------------|
| ![Página del juego](docs/screenshots/play.webp) | ![Aviso de que no hay más juegos por ahora](docs/screenshots/more-games.webp) |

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
│   ├── components/   # Componentes Astro; plantillas de página en pages/
│   ├── layouts/      # Plantilla base
│   ├── i18n/         # Textos, imágenes y rutas por idioma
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

La web está disponible en 13 idiomas. El sueco es el idioma por defecto y no lleva prefijo en la URL.

| Idioma | Código | URL |
|--------|--------|-----|
| Sueco | `sv` | `/` |
| Noruego | `no` | `/no/` |
| Danés | `da` | `/da/` |
| Finés | `fi` | `/fi/` |
| Inglés | `en` | `/en/` |
| Español | `es` | `/es/` |
| Alemán | `de` | `/de/` |
| Francés | `fr` | `/fr/` |
| Portugués | `pt` | `/pt/` |
| Portugués de Brasil | `br` | `/br/` |
| Italiano | `it` | `/it/` |
| Neerlandés | `nl` | `/nl/` |
| Griego | `gr` | `/gr/` |

Cada idioma tiene inicio, preguntas frecuentes, contacto y juego. El blog solo está en sueco.

Dónde se cambian los textos, dentro de `unoregler-web/src/i18n/`:

| Archivo | Contenido |
|---------|-----------|
| `pages/<código>.json` | Textos de las cuatro páginas |
| `ui.ts` | Menú, formulario, reglas del juego y lista de idiomas |
| `images.ts` | Ilustraciones y PDF de cada idioma |
| `routes.ts` | URL que cambian según el idioma |

Si falta un texto en un idioma, se muestra en sueco.

## Notas y limitaciones

- El blog (`/blog`) está escrito como páginas `.astro`.
- El sitemap se genera al compilar con `@astrojs/sitemap`.
- Las traducciones no han sido revisadas por hablantes nativos.
- El texto de algunas imágenes está solo en sueco.
- No hay tests automatizados.

## ¿Hablamos?

¿Necesitas una web rápida y en varios idiomas? Escríbeme a [hola@javilazaro.es](mailto:hola@javilazaro.es?subject=Web%20para%20mi%20empresa) y cuéntame tu proyecto.
