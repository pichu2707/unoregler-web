# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · **Dansk** · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Kildekoden til [unoregler.com](https://unoregler.com/), et flersproget websted om reglerne for kortspillet UNO, med ofte stillede spørgsmål, blog, kontaktformular og et spil i browseren. Det er bygget med Astro og renderes på serveren i Cloudflare Workers.

Applikationen ligger i mappen [`unoregler-web/`](../../unoregler-web/).

![Forsiden på spansk](../screenshots/home-es.webp)

## Skærmbilleder

| Forsiden på svensk | Forsiden på engelsk |
|-----------------|------------------|
| ![Forsiden på svensk](../screenshots/home.webp) | ![Forsiden på engelsk](../screenshots/home-en.webp) |

| Onlinespil | Besked om kommende spil |
|----------------|--------------------------|
| ![Spilsiden](../screenshots/play.webp) | ![Besked om, at der ikke er flere spil lige nu](../screenshots/more-games.webp) |

<details>
<summary>Mobilversion</summary>

<img src="../screenshots/mobile.webp" alt="Forsiden på mobil" width="320">

</details>

## Krav

- Node.js `18.20.8`, `^20.3.0` eller `>=22` (krav i Astro 5)
- [pnpm](https://pnpm.io/)
- En [Resend](https://resend.com/)-konto til kontaktformularen
- En Cloudflare-konto til udrulning

## Installation

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Hvis pnpm stopper med `ERR_PNPM_IGNORED_BUILDS`, så kør `pnpm approve-builds` for at godkende scripts til `esbuild`, `sharp` og `workerd`.

## Brug

| Kommando | Handling |
|---------|--------|
| `pnpm dev` | Udviklingsserver |
| `pnpm build` | Bygger til `dist/` |
| `npx wrangler dev` | Tester buildet som Worker |
| `npx wrangler deploy` | Udruller med konfigurationen i `wrangler.jsonc` |

## Struktur

```text
unoregler-web/
├── src/
│   ├── pages/        # Ruter: svensk i roden og en mappe pr. sprog
│   ├── components/   # Astro-komponenter; sideskabeloner i pages/
│   ├── layouts/      # Grundskabelon
│   ├── i18n/         # Tekster, billeder og ruter pr. sprog
│   ├── actions/      # Handlingen for kontaktformularen
│   └── server/mailer # Afsendelse via Resends API
├── public/           # Billeder, PDF med reglerne og spillet (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Konfiguration

### Miljøvariabler

Opret `unoregler-web/.env` (ignoreres af git):

| Variabel | Brug |
|----------|-----|
| `RESEND_API_KEY` | Nøgle til Resends API |
| `FROM_EMAIL` | Afsender af beskederne |
| `TO_EMAIL` | Modtager af beskederne |

Koden læser dem med `import.meta.env`, som Vite opløser ved build: de skal være tilgængelige under `pnpm build`. Nøglen kan ende i `dist/`, så offentliggør ikke den mappe.

### Sprog

Webstedet findes på 13 sprog. Svensk er standardsproget og har intet præfiks i URL'en.

| Sprog | Kode | URL |
|--------|--------|-----|
| Svensk | `sv` | `/` |
| Norsk | `no` | `/no/` |
| Dansk | `da` | `/da/` |
| Finsk | `fi` | `/fi/` |
| Engelsk | `en` | `/en/` |
| Spansk | `es` | `/es/` |
| Tysk | `de` | `/de/` |
| Fransk | `fr` | `/fr/` |
| Portugisisk | `pt` | `/pt/` |
| Brasiliansk portugisisk | `br` | `/br/` |
| Italiensk | `it` | `/it/` |
| Nederlandsk | `nl` | `/nl/` |
| Græsk | `gr` | `/gr/` |

Hvert sprog har forside, ofte stillede spørgsmål, kontakt og spil. Bloggen findes kun på svensk.

Her ændrer du teksterne, i `unoregler-web/src/i18n/`:

| Fil | Indhold |
|---------|-----------|
| `pages/<kode>.json` | Teksterne på de fire sider |
| `ui.ts` | Menu, formular, spilleregler og sprogliste |
| `images.ts` | Illustrationer og PDF for hvert sprog |
| `routes.ts` | URL'er, der varierer fra sprog til sprog |

Mangler en tekst på et sprog, vises den på svensk.

## Bemærkninger og begrænsninger

- Bloggen (`/blog`) er skrevet som `.astro`-sider.
- Sitemappet genereres ved build med `@astrojs/sitemap`.
- Oversættelserne er ikke gennemgået af modersmålstalende.
- Teksten i nogle billeder findes kun på svensk.
- Der er ingen automatiske tests.
