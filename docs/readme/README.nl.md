# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · **Nederlands** · [Ελληνικά](README.gr.md)

Broncode van [unoregler.com](https://unoregler.com/), een meertalige site over de regels van het spel UNO, met veelgestelde vragen, blog, contactformulier en een spel in de browser. De site is gebouwd met Astro en wordt server-side gerenderd op Cloudflare Workers.

De applicatie staat in de map [`unoregler-web/`](../../unoregler-web/).

![Startpagina in het Spaans](../screenshots/home-es.webp)

## Schermafbeeldingen

| Startpagina in het Zweeds | Startpagina in het Engels |
|---------------------------|---------------------------|
| ![Startpagina in het Zweeds](../screenshots/home.webp) | ![Startpagina in het Engels](../screenshots/home-en.webp) |

| Online spel | Melding over meer spellen |
|-------------|---------------------------|
| ![Spelpagina](../screenshots/play.webp) | ![Melding dat er voorlopig geen andere spellen zijn](../screenshots/more-games.webp) |

<details>
<summary>Mobiele versie</summary>

<img src="../screenshots/mobile.webp" alt="Startpagina op mobiel" width="320">

</details>

## Vereisten

- Node.js `18.20.8`, `^20.3.0` of `>=22` (vereiste van Astro 5)
- [pnpm](https://pnpm.io/)
- Een [Resend](https://resend.com/)-account voor het contactformulier
- Een Cloudflare-account om te deployen

## Installatie

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Als pnpm stopt met `ERR_PNPM_IGNORED_BUILDS`, voer dan `pnpm approve-builds` uit om de scripts van `esbuild`, `sharp` en `workerd` toe te staan.

## Gebruik

| Commando | Actie |
|----------|-------|
| `pnpm dev` | Ontwikkelserver |
| `pnpm build` | Bouwt naar `dist/` |
| `npx wrangler dev` | Test de build als Worker |
| `npx wrangler deploy` | Deployt met de configuratie uit `wrangler.jsonc` |

## Structuur

```text
unoregler-web/
├── src/
│   ├── pages/        # Routes: Zweeds in de root en een map per taal
│   ├── components/   # Astro-componenten; paginasjablonen in pages/
│   ├── layouts/      # Basissjabloon
│   ├── i18n/         # Teksten, afbeeldingen en routes per taal
│   ├── actions/      # Actie van het contactformulier
│   └── server/mailer # Verzending via de Resend-API
├── public/           # Afbeeldingen, PDF's met de regels en spel (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Configuratie

### Omgevingsvariabelen

Maak `unoregler-web/.env` aan (genegeerd door git):

| Variabele | Gebruik |
|-----------|---------|
| `RESEND_API_KEY` | Sleutel van de Resend-API |
| `FROM_EMAIL` | Afzender van de berichten |
| `TO_EMAIL` | Ontvanger van de berichten |

De code leest ze met `import.meta.env`, dat Vite tijdens het bouwen invult: ze moeten beschikbaar zijn tijdens `pnpm build`. De sleutel kan in `dist/` terechtkomen, dus publiceer die map niet.

### Talen

De website is beschikbaar in 13 talen. Zweeds is de standaardtaal en heeft geen voorvoegsel in de URL.

| Taal | Code | URL |
|------|------|-----|
| Zweeds | `sv` | `/` |
| Noors | `no` | `/no/` |
| Deens | `da` | `/da/` |
| Fins | `fi` | `/fi/` |
| Engels | `en` | `/en/` |
| Spaans | `es` | `/es/` |
| Duits | `de` | `/de/` |
| Frans | `fr` | `/fr/` |
| Portugees | `pt` | `/pt/` |
| Braziliaans Portugees | `br` | `/br/` |
| Italiaans | `it` | `/it/` |
| Nederlands | `nl` | `/nl/` |
| Grieks | `gr` | `/gr/` |

Elke taal heeft een startpagina, veelgestelde vragen, contact en spel. De blog is er alleen in het Zweeds.

Waar je de teksten aanpast, binnen `unoregler-web/src/i18n/`:

| Bestand | Inhoud |
|---------|--------|
| `pages/<code>.json` | Teksten van de vier pagina's |
| `ui.ts` | Menu, formulier, spelregels en talenlijst |
| `images.ts` | Illustraties en PDF's per taal |
| `routes.ts` | URL's die per taal verschillen |

Als een tekst in een taal ontbreekt, wordt die in het Zweeds getoond.

## Opmerkingen en beperkingen

- De blog (`/blog`) is geschreven als `.astro`-pagina's.
- De sitemap wordt tijdens het bouwen gegenereerd met `@astrojs/sitemap`.
- De vertalingen zijn niet door moedertaalsprekers nagekeken.
- De tekst in sommige afbeeldingen is alleen in het Zweeds.
- Er zijn geen geautomatiseerde tests.
