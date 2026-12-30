# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · **Français** · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Code de [unoregler.com](https://unoregler.com/), un site multilingue sur les règles du jeu UNO, avec une FAQ, un blog, un formulaire de contact et un jeu dans le navigateur. Il est réalisé avec Astro et rendu côté serveur sur Cloudflare Workers.

L’application se trouve dans le dossier [`unoregler-web/`](../../unoregler-web/).

![Page d’accueil en espagnol](../screenshots/home-es.webp)

## Captures d’écran

| Accueil en suédois | Accueil en anglais |
|-----------------|------------------|
| ![Page d’accueil en suédois](../screenshots/home.webp) | ![Page d’accueil en anglais](../screenshots/home-en.webp) |

| Jeu en ligne | Message sur les prochains jeux |
|----------------|--------------------------|
| ![Page du jeu](../screenshots/play.webp) | ![Message indiquant qu’il n’y a pas d’autres jeux pour le moment](../screenshots/more-games.webp) |

<details>
<summary>Version mobile</summary>

<img src="../screenshots/mobile.webp" alt="Page d’accueil sur mobile" width="320">

</details>

## Prérequis

- Node.js `18.20.8`, `^20.3.0` ou `>=22` (exigence d’Astro 5)
- [pnpm](https://pnpm.io/)
- Un compte [Resend](https://resend.com/) pour le formulaire de contact
- Un compte Cloudflare pour le déploiement

## Installation

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Si pnpm se termine avec `ERR_PNPM_IGNORED_BUILDS`, exécutez `pnpm approve-builds` pour autoriser les scripts de `esbuild`, `sharp` et `workerd`.

## Utilisation

| Commande | Action |
|---------|--------|
| `pnpm dev` | Serveur de développement |
| `pnpm build` | Compile dans `dist/` |
| `npx wrangler dev` | Teste le build en tant que Worker |
| `npx wrangler deploy` | Déploie avec la configuration de `wrangler.jsonc` |

## Structure

```text
unoregler-web/
├── src/
│   ├── pages/        # Routes : suédois à la racine et un dossier par langue
│   ├── components/   # Composants Astro ; modèles de page dans pages/
│   ├── layouts/      # Modèle de base
│   ├── i18n/         # Textes, images et routes par langue
│   ├── actions/      # Action du formulaire de contact
│   └── server/mailer # Envoi via l’API de Resend
├── public/           # Images, PDF des règles et jeu (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Configuration

### Variables d’environnement

Créez `unoregler-web/.env` (ignoré par git) :

| Variable | Utilisation |
|----------|-----|
| `RESEND_API_KEY` | Clé de l’API de Resend |
| `FROM_EMAIL` | Expéditeur des messages |
| `TO_EMAIL` | Destinataire des messages |

Le code les lit avec `import.meta.env`, que Vite résout à la compilation : elles doivent être disponibles pendant `pnpm build`. La clé peut se retrouver incluse dans `dist/`, ne publiez donc pas ce dossier.

### Langues

Le site est disponible en 13 langues. Le suédois est la langue par défaut et n’a pas de préfixe dans l’URL.

| Langue | Code | URL |
|--------|--------|-----|
| Suédois | `sv` | `/` |
| Norvégien | `no` | `/no/` |
| Danois | `da` | `/da/` |
| Finnois | `fi` | `/fi/` |
| Anglais | `en` | `/en/` |
| Espagnol | `es` | `/es/` |
| Allemand | `de` | `/de/` |
| Français | `fr` | `/fr/` |
| Portugais | `pt` | `/pt/` |
| Portugais du Brésil | `br` | `/br/` |
| Italien | `it` | `/it/` |
| Néerlandais | `nl` | `/nl/` |
| Grec | `gr` | `/gr/` |

Chaque langue dispose d’une page d’accueil, d’une FAQ, d’une page de contact et d’un jeu. Le blog n’existe qu’en suédois.

Où modifier les textes, dans `unoregler-web/src/i18n/` :

| Fichier | Contenu |
|---------|-----------|
| `pages/<code>.json` | Textes des quatre pages |
| `ui.ts` | Menu, formulaire, règles du jeu et liste des langues |
| `images.ts` | Illustrations et PDF de chaque langue |
| `routes.ts` | URL qui changent selon la langue |

S’il manque un texte dans une langue, il s’affiche en suédois.

## Remarques et limites

- Le blog (`/blog`) est écrit sous forme de pages `.astro`.
- Le sitemap est généré à la compilation avec `@astrojs/sitemap`.
- Les traductions n’ont pas été relues par des locuteurs natifs.
- Le texte de certaines images n’existe qu’en suédois.
- Il n’y a pas de tests automatisés.
