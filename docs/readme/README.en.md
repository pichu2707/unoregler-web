# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · **English** · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Source code of [unoregler.com](https://unoregler.com/), a multilingual site about the rules of the UNO game, with frequently asked questions, a blog, a contact form and a game in the browser. It is built with Astro and server-rendered on Cloudflare Workers.

The application is in the [`unoregler-web/`](../../unoregler-web/) folder.

![Home page in Spanish](../screenshots/home-es.webp)

## Screenshots

| Home in Swedish | Home in English |
|-----------------|------------------|
| ![Home page in Swedish](../screenshots/home.webp) | ![Home page in English](../screenshots/home-en.webp) |

| Online game | Upcoming games notice |
|----------------|--------------------------|
| ![Game page](../screenshots/play.webp) | ![Notice saying there are no more games for now](../screenshots/more-games.webp) |

<details>
<summary>Mobile version</summary>

<img src="../screenshots/mobile.webp" alt="Home page on mobile" width="320">

</details>

## Requirements

- Node.js `18.20.8`, `^20.3.0` or `>=22` (required by Astro 5)
- [pnpm](https://pnpm.io/)
- A [Resend](https://resend.com/) account for the contact form
- A Cloudflare account to deploy

## Installation

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

If pnpm ends with `ERR_PNPM_IGNORED_BUILDS`, run `pnpm approve-builds` to allow the `esbuild`, `sharp` and `workerd` scripts.

## Usage

| Command | Action |
|---------|--------|
| `pnpm dev` | Development server |
| `pnpm build` | Builds into `dist/` |
| `npx wrangler dev` | Tests the build as a Worker |
| `npx wrangler deploy` | Deploys with the `wrangler.jsonc` configuration |

## Structure

```text
unoregler-web/
├── src/
│   ├── pages/        # Routes: Swedish at the root and one folder per language
│   ├── components/   # Astro components; page templates in pages/
│   ├── layouts/      # Base layout
│   ├── i18n/         # Texts, images and routes per language
│   ├── actions/      # Contact form action
│   └── server/mailer # Sending through the Resend API
├── public/           # Images, rules PDFs and game (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Configuration

### Environment variables

Create `unoregler-web/.env` (ignored by git):

| Variable | Use |
|----------|-----|
| `RESEND_API_KEY` | Resend API key |
| `FROM_EMAIL` | Sender of the messages |
| `TO_EMAIL` | Recipient of the messages |

The code reads them with `import.meta.env`, which Vite resolves at build time: they must be available during `pnpm build`. The key may end up included in `dist/`, so do not publish that folder.

### Languages

The site is available in 13 languages. Swedish is the default language and has no URL prefix.

| Language | Code | URL |
|--------|--------|-----|
| Swedish | `sv` | `/` |
| Norwegian | `no` | `/no/` |
| Danish | `da` | `/da/` |
| Finnish | `fi` | `/fi/` |
| English | `en` | `/en/` |
| Spanish | `es` | `/es/` |
| German | `de` | `/de/` |
| French | `fr` | `/fr/` |
| Portuguese | `pt` | `/pt/` |
| Brazilian Portuguese | `br` | `/br/` |
| Italian | `it` | `/it/` |
| Dutch | `nl` | `/nl/` |
| Greek | `gr` | `/gr/` |

Each language has a home page, frequently asked questions, contact and game. The blog is only in Swedish.

Where to change the texts, inside `unoregler-web/src/i18n/`:

| File | Content |
|---------|-----------|
| `pages/<code>.json` | Texts of the four pages |
| `ui.ts` | Menu, form, game rules and language list |
| `images.ts` | Illustrations and PDF for each language |
| `routes.ts` | URLs that change depending on the language |

If a text is missing in a language, it is shown in Swedish.

## Notes and limitations

- The blog (`/blog`) is written as `.astro` pages.
- The sitemap is generated at build time with `@astrojs/sitemap`.
- The translations have not been reviewed by native speakers.
- The text in some images is only in Swedish.
- There are no automated tests.
