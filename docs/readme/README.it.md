# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · **Italiano** · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Codice di [unoregler.com](https://unoregler.com/), un sito multilingue sulle regole del gioco UNO, con domande frequenti, blog, modulo di contatto e un gioco nel browser. È realizzato con Astro e renderizzato lato server su Cloudflare Workers.

L’applicazione si trova nella cartella [`unoregler-web/`](../../unoregler-web/).

![Home page in spagnolo](../screenshots/home-es.webp)

## Schermate

| Home in svedese | Home in inglese |
|-----------------|------------------|
| ![Home page in svedese](../screenshots/home.webp) | ![Home page in inglese](../screenshots/home-en.webp) |

| Gioco online | Avviso sui prossimi giochi |
|----------------|--------------------------|
| ![Pagina del gioco](../screenshots/play.webp) | ![Avviso che per ora non ci sono altri giochi](../screenshots/more-games.webp) |

<details>
<summary>Versione mobile</summary>

<img src="../screenshots/mobile.webp" alt="Home page su dispositivo mobile" width="320">

</details>

## Requisiti

- Node.js `18.20.8`, `^20.3.0` o `>=22` (requisito di Astro 5)
- [pnpm](https://pnpm.io/)
- Un account [Resend](https://resend.com/) per il modulo di contatto
- Un account Cloudflare per il deploy

## Installazione

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Se pnpm termina con `ERR_PNPM_IGNORED_BUILDS`, esegui `pnpm approve-builds` per autorizzare gli script di `esbuild`, `sharp` e `workerd`.

## Utilizzo

| Comando | Azione |
|---------|--------|
| `pnpm dev` | Server di sviluppo |
| `pnpm build` | Compila in `dist/` |
| `npx wrangler dev` | Prova la build come Worker |
| `npx wrangler deploy` | Esegue il deploy con la configurazione di `wrangler.jsonc` |

## Struttura

```text
unoregler-web/
├── src/
│   ├── pages/        # Route: svedese nella radice e una cartella per lingua
│   ├── components/   # Componenti Astro; modelli di pagina in pages/
│   ├── layouts/      # Layout di base
│   ├── i18n/         # Testi, immagini e route per lingua
│   ├── actions/      # Azione del modulo di contatto
│   └── server/mailer # Invio tramite l’API di Resend
├── public/           # Immagini, PDF delle regole e gioco (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Configurazione

### Variabili d’ambiente

Crea `unoregler-web/.env` (ignorato da git):

| Variabile | Uso |
|----------|-----|
| `RESEND_API_KEY` | Chiave dell’API di Resend |
| `FROM_EMAIL` | Mittente dei messaggi |
| `TO_EMAIL` | Destinatario dei messaggi |

Il codice le legge con `import.meta.env`, che Vite risolve in fase di compilazione: devono essere disponibili durante `pnpm build`. La chiave può finire inclusa in `dist/`, quindi non pubblicare quella cartella.

### Lingue

Il sito è disponibile in 13 lingue. Lo svedese è la lingua predefinita e non ha prefisso nell’URL.

| Lingua | Codice | URL |
|--------|--------|-----|
| Svedese | `sv` | `/` |
| Norvegese | `no` | `/no/` |
| Danese | `da` | `/da/` |
| Finlandese | `fi` | `/fi/` |
| Inglese | `en` | `/en/` |
| Spagnolo | `es` | `/es/` |
| Tedesco | `de` | `/de/` |
| Francese | `fr` | `/fr/` |
| Portoghese | `pt` | `/pt/` |
| Portoghese del Brasile | `br` | `/br/` |
| Italiano | `it` | `/it/` |
| Olandese | `nl` | `/nl/` |
| Greco | `gr` | `/gr/` |

Ogni lingua ha home page, domande frequenti, contatti e gioco. Il blog è disponibile solo in svedese.

Dove si modificano i testi, all’interno di `unoregler-web/src/i18n/`:

| File | Contenuto |
|---------|-----------|
| `pages/<codice>.json` | Testi delle quattro pagine |
| `ui.ts` | Menu, modulo, regole del gioco ed elenco delle lingue |
| `images.ts` | Illustrazioni e PDF di ogni lingua |
| `routes.ts` | URL che cambiano in base alla lingua |

Se in una lingua manca un testo, viene mostrato in svedese.

## Note e limitazioni

- Il blog (`/blog`) è scritto come pagine `.astro`.
- La sitemap viene generata in fase di compilazione con `@astrojs/sitemap`.
- Le traduzioni non sono state revisionate da madrelingua.
- Il testo di alcune immagini è solo in svedese.
- Non ci sono test automatici.
