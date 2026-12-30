# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · **Deutsch** · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Quellcode von [unoregler.com](https://unoregler.com/), einer mehrsprachigen Website über die Regeln des Spiels UNO, mit häufigen Fragen, Blog, Kontaktformular und einem Spiel im Browser. Sie ist mit Astro gebaut und wird serverseitig auf Cloudflare Workers gerendert.

Die Anwendung liegt im Ordner [`unoregler-web/`](../../unoregler-web/).

![Startseite auf Spanisch](../screenshots/home-es.webp)

## Screenshots

| Startseite auf Schwedisch | Startseite auf Englisch |
|---------------------------|-------------------------|
| ![Startseite auf Schwedisch](../screenshots/home.webp) | ![Startseite auf Englisch](../screenshots/home-en.webp) |

| Online-Spiel | Hinweis zu weiteren Spielen |
|--------------|-----------------------------|
| ![Seite des Spiels](../screenshots/play.webp) | ![Hinweis, dass es zurzeit keine weiteren Spiele gibt](../screenshots/more-games.webp) |

<details>
<summary>Mobile Version</summary>

<img src="../screenshots/mobile.webp" alt="Startseite auf dem Handy" width="320">

</details>

## Voraussetzungen

- Node.js `18.20.8`, `^20.3.0` oder `>=22` (Anforderung von Astro 5)
- [pnpm](https://pnpm.io/)
- Ein [Resend](https://resend.com/)-Konto für das Kontaktformular
- Ein Cloudflare-Konto für das Deployment

## Installation

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Wenn pnpm mit `ERR_PNPM_IGNORED_BUILDS` abbricht, führe `pnpm approve-builds` aus, um die Skripte von `esbuild`, `sharp` und `workerd` zu erlauben.

## Verwendung

| Befehl | Aktion |
|--------|--------|
| `pnpm dev` | Entwicklungsserver |
| `pnpm build` | Baut nach `dist/` |
| `npx wrangler dev` | Testet den Build als Worker |
| `npx wrangler deploy` | Deployt mit der Konfiguration aus `wrangler.jsonc` |

## Struktur

```text
unoregler-web/
├── src/
│   ├── pages/        # Routen: Schwedisch im Stammverzeichnis und ein Ordner pro Sprache
│   ├── components/   # Astro-Komponenten; Seitenvorlagen in pages/
│   ├── layouts/      # Basisvorlage
│   ├── i18n/         # Texte, Bilder und Routen pro Sprache
│   ├── actions/      # Aktion des Kontaktformulars
│   └── server/mailer # Versand über die Resend-API
├── public/           # Bilder, Regel-PDFs und Spiel (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Konfiguration

### Umgebungsvariablen

Lege `unoregler-web/.env` an (wird von git ignoriert):

| Variable | Verwendung |
|----------|------------|
| `RESEND_API_KEY` | Schlüssel der Resend-API |
| `FROM_EMAIL` | Absender der Nachrichten |
| `TO_EMAIL` | Empfänger der Nachrichten |

Der Code liest sie über `import.meta.env`, das Vite beim Bauen auflöst: Sie müssen während `pnpm build` verfügbar sein. Der Schlüssel kann in `dist/` enthalten sein, veröffentliche diesen Ordner also nicht.

### Sprachen

Die Website ist in 13 Sprachen verfügbar. Schwedisch ist die Standardsprache und hat kein Präfix in der URL.

| Sprache | Code | URL |
|---------|------|-----|
| Schwedisch | `sv` | `/` |
| Norwegisch | `no` | `/no/` |
| Dänisch | `da` | `/da/` |
| Finnisch | `fi` | `/fi/` |
| Englisch | `en` | `/en/` |
| Spanisch | `es` | `/es/` |
| Deutsch | `de` | `/de/` |
| Französisch | `fr` | `/fr/` |
| Portugiesisch | `pt` | `/pt/` |
| Brasilianisches Portugiesisch | `br` | `/br/` |
| Italienisch | `it` | `/it/` |
| Niederländisch | `nl` | `/nl/` |
| Griechisch | `gr` | `/gr/` |

Jede Sprache hat Startseite, häufige Fragen, Kontakt und Spiel. Den Blog gibt es nur auf Schwedisch.

Wo die Texte geändert werden, innerhalb von `unoregler-web/src/i18n/`:

| Datei | Inhalt |
|-------|--------|
| `pages/<code>.json` | Texte der vier Seiten |
| `ui.ts` | Menü, Formular, Spielregeln und Sprachenliste |
| `images.ts` | Illustrationen und PDFs jeder Sprache |
| `routes.ts` | URLs, die sich je nach Sprache ändern |

Fehlt ein Text in einer Sprache, wird er auf Schwedisch angezeigt.

## Hinweise und Einschränkungen

- Der Blog (`/blog`) ist in Form von `.astro`-Seiten geschrieben.
- Die Sitemap wird beim Bauen mit `@astrojs/sitemap` erzeugt.
- Die Übersetzungen wurden nicht von Muttersprachlern geprüft.
- Der Text in einigen Bildern ist nur auf Schwedisch.
- Es gibt keine automatisierten Tests.
