# unoregler-web

[Español](../../README.md) · **Svenska** · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Källkoden till [unoregler.com](https://unoregler.com/), en flerspråkig webbplats om reglerna för kortspelet UNO, med vanliga frågor, blogg, kontaktformulär och ett spel i webbläsaren. Den är byggd med Astro och renderas på servern i Cloudflare Workers.

Applikationen ligger i mappen [`unoregler-web/`](../../unoregler-web/).

![Startsidan på spanska](../screenshots/home-es.webp)

## Skärmbilder

| Startsidan på svenska | Startsidan på engelska |
|-----------------|------------------|
| ![Startsidan på svenska](../screenshots/home.webp) | ![Startsidan på engelska](../screenshots/home-en.webp) |

| Onlinespel | Meddelande om kommande spel |
|----------------|--------------------------|
| ![Spelsidan](../screenshots/play.webp) | ![Meddelande om att det inte finns fler spel just nu](../screenshots/more-games.webp) |

<details>
<summary>Mobilversion</summary>

<img src="../screenshots/mobile.webp" alt="Startsidan i mobilen" width="320">

</details>

## Krav

- Node.js `18.20.8`, `^20.3.0` eller `>=22` (krav från Astro 5)
- [pnpm](https://pnpm.io/)
- Ett [Resend](https://resend.com/)-konto för kontaktformuläret
- Ett Cloudflare-konto för driftsättning

## Installation

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Om pnpm avslutas med `ERR_PNPM_IGNORED_BUILDS`, kör `pnpm approve-builds` för att tillåta skripten för `esbuild`, `sharp` och `workerd`.

## Användning

| Kommando | Åtgärd |
|---------|--------|
| `pnpm dev` | Utvecklingsserver |
| `pnpm build` | Bygger till `dist/` |
| `npx wrangler dev` | Testar bygget som Worker |
| `npx wrangler deploy` | Driftsätter med konfigurationen i `wrangler.jsonc` |

## Struktur

```text
unoregler-web/
├── src/
│   ├── pages/        # Rutter: svenska i roten och en mapp per språk
│   ├── components/   # Astro-komponenter; sidmallar i pages/
│   ├── layouts/      # Basmall
│   ├── i18n/         # Texter, bilder och rutter per språk
│   ├── actions/      # Åtgärden för kontaktformuläret
│   └── server/mailer # Utskick via Resends API
├── public/           # Bilder, PDF med reglerna och spelet (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Konfiguration

### Miljövariabler

Skapa `unoregler-web/.env` (ignoreras av git):

| Variabel | Användning |
|----------|-----|
| `RESEND_API_KEY` | Nyckel till Resends API |
| `FROM_EMAIL` | Meddelandenas avsändare |
| `TO_EMAIL` | Meddelandenas mottagare |

Koden läser dem med `import.meta.env`, som Vite löser upp vid bygget: de måste vara tillgängliga under `pnpm build`. Nyckeln kan hamna i `dist/`, så publicera inte den mappen.

### Språk

Webbplatsen finns på 13 språk. Svenska är standardspråket och har inget prefix i URL:en.

| Språk | Kod | URL |
|--------|--------|-----|
| Svenska | `sv` | `/` |
| Norska | `no` | `/no/` |
| Danska | `da` | `/da/` |
| Finska | `fi` | `/fi/` |
| Engelska | `en` | `/en/` |
| Spanska | `es` | `/es/` |
| Tyska | `de` | `/de/` |
| Franska | `fr` | `/fr/` |
| Portugisiska | `pt` | `/pt/` |
| Brasiliansk portugisiska | `br` | `/br/` |
| Italienska | `it` | `/it/` |
| Nederländska | `nl` | `/nl/` |
| Grekiska | `gr` | `/gr/` |

Varje språk har startsida, vanliga frågor, kontakt och spel. Bloggen finns bara på svenska.

Här ändrar du texterna, i `unoregler-web/src/i18n/`:

| Fil | Innehåll |
|---------|-----------|
| `pages/<kod>.json` | Texterna på de fyra sidorna |
| `ui.ts` | Meny, formulär, spelregler och språklista |
| `images.ts` | Illustrationer och PDF för varje språk |
| `routes.ts` | URL:er som varierar mellan språken |

Om en text saknas på ett språk visas den på svenska.

## Anmärkningar och begränsningar

- Bloggen (`/blog`) är skriven som `.astro`-sidor.
- Sitemapen genereras vid bygget med `@astrojs/sitemap`.
- Översättningarna har inte granskats av modersmålstalare.
- Texten i vissa bilder finns bara på svenska.
- Det finns inga automatiska tester.
