# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · **Norsk** · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Kildekoden til [unoregler.com](https://unoregler.com/), et flerspråklig nettsted om reglene i kortspillet UNO, med vanlige spørsmål, blogg, kontaktskjema og et spill i nettleseren. Det er laget med Astro og rendres på serveren i Cloudflare Workers.

Applikasjonen ligger i mappen [`unoregler-web/`](../../unoregler-web/).

![Forsiden på spansk](../screenshots/home-es.webp)

## Skjermbilder

| Forsiden på svensk | Forsiden på engelsk |
|-----------------|------------------|
| ![Forsiden på svensk](../screenshots/home.webp) | ![Forsiden på engelsk](../screenshots/home-en.webp) |

| Spill på nett | Melding om kommende spill |
|----------------|--------------------------|
| ![Spillsiden](../screenshots/play.webp) | ![Melding om at det ikke er flere spill akkurat nå](../screenshots/more-games.webp) |

<details>
<summary>Mobilversjon</summary>

<img src="../screenshots/mobile.webp" alt="Forsiden på mobil" width="320">

</details>

## Krav

- Node.js `18.20.8`, `^20.3.0` eller `>=22` (krav i Astro 5)
- [pnpm](https://pnpm.io/)
- En [Resend](https://resend.com/)-konto til kontaktskjemaet
- En Cloudflare-konto for utrulling

## Installasjon

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Hvis pnpm avslutter med `ERR_PNPM_IGNORED_BUILDS`, kjører du `pnpm approve-builds` for å godkjenne skriptene til `esbuild`, `sharp` og `workerd`.

## Bruk

| Kommando | Handling |
|---------|--------|
| `pnpm dev` | Utviklingsserver |
| `pnpm build` | Bygger til `dist/` |
| `npx wrangler dev` | Tester bygget som Worker |
| `npx wrangler deploy` | Ruller ut med konfigurasjonen i `wrangler.jsonc` |

## Struktur

```text
unoregler-web/
├── src/
│   ├── pages/        # Ruter: svensk i roten og én mappe per språk
│   ├── components/   # Astro-komponenter; sidemaler i pages/
│   ├── layouts/      # Grunnmal
│   ├── i18n/         # Tekster, bilder og ruter per språk
│   ├── actions/      # Handlingen for kontaktskjemaet
│   └── server/mailer # Utsending via Resends API
├── public/           # Bilder, PDF med reglene og spillet (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Konfigurasjon

### Miljøvariabler

Opprett `unoregler-web/.env` (ignoreres av git):

| Variabel | Bruk |
|----------|-----|
| `RESEND_API_KEY` | Nøkkel til Resends API |
| `FROM_EMAIL` | Avsender av meldingene |
| `TO_EMAIL` | Mottaker av meldingene |

Koden leser dem med `import.meta.env`, som Vite løser opp ved bygging: de må være tilgjengelige under `pnpm build`. Nøkkelen kan bli liggende i `dist/`, så ikke publiser den mappen.

### Språk

Nettstedet er tilgjengelig på 13 språk. Svensk er standardspråket og har ikke noe prefiks i URL-en.

| Språk | Kode | URL |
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
| Gresk | `gr` | `/gr/` |

Hvert språk har forside, vanlige spørsmål, kontakt og spill. Bloggen finnes bare på svensk.

Her endrer du tekstene, i `unoregler-web/src/i18n/`:

| Fil | Innhold |
|---------|-----------|
| `pages/<kode>.json` | Tekstene på de fire sidene |
| `ui.ts` | Meny, skjema, spilleregler og språkliste |
| `images.ts` | Illustrasjoner og PDF for hvert språk |
| `routes.ts` | URL-er som varierer fra språk til språk |

Mangler en tekst på et språk, vises den på svensk.

## Merknader og begrensninger

- Bloggen (`/blog`) er skrevet som `.astro`-sider.
- Sitemapen genereres ved bygging med `@astrojs/sitemap`.
- Oversettelsene er ikke kontrollert av morsmålsbrukere.
- Teksten i noen bilder finnes bare på svensk.
- Det finnes ingen automatiske tester.
