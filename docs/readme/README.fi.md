# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · **Suomi** · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

[unoregler.com](https://unoregler.com/)-sivuston lähdekoodi. Sivusto on monikielinen ja kertoo UNO-korttipelin säännöistä. Siinä on usein kysytyt kysymykset, blogi, yhteydenottolomake ja selaimessa pelattava peli. Se on tehty Astrolla ja renderöidään palvelimella Cloudflare Workersissa.

Sovellus on kansiossa [`unoregler-web/`](../../unoregler-web/).

![Etusivu espanjaksi](../screenshots/home-es.webp)

## Kuvakaappaukset

| Etusivu ruotsiksi | Etusivu englanniksi |
|-----------------|------------------|
| ![Etusivu ruotsiksi](../screenshots/home.webp) | ![Etusivu englanniksi](../screenshots/home-en.webp) |

| Verkkopeli | Ilmoitus tulevista peleistä |
|----------------|--------------------------|
| ![Pelisivu](../screenshots/play.webp) | ![Ilmoitus, että muita pelejä ei ole vielä saatavilla](../screenshots/more-games.webp) |

<details>
<summary>Mobiiliversio</summary>

<img src="../screenshots/mobile.webp" alt="Etusivu mobiililaitteella" width="320">

</details>

## Vaatimukset

- Node.js `18.20.8`, `^20.3.0` tai `>=22` (Astro 5:n vaatimus)
- [pnpm](https://pnpm.io/)
- [Resend](https://resend.com/)-tili yhteydenottolomaketta varten
- Cloudflare-tili julkaisemista varten

## Asennus

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Jos pnpm päättyy virheeseen `ERR_PNPM_IGNORED_BUILDS`, suorita `pnpm approve-builds` hyväksyäksesi pakettien `esbuild`, `sharp` ja `workerd` skriptit.

## Käyttö

| Komento | Toiminto |
|---------|--------|
| `pnpm dev` | Kehityspalvelin |
| `pnpm build` | Kääntää hakemistoon `dist/` |
| `npx wrangler dev` | Testaa käännöksen Workerina |
| `npx wrangler deploy` | Julkaisee tiedoston `wrangler.jsonc` asetuksilla |

## Rakenne

```text
unoregler-web/
├── src/
│   ├── pages/        # Reitit: ruotsi juuressa ja yksi kansio kutakin kieltä kohden
│   ├── components/   # Astro-komponentit; sivupohjat kansiossa pages/
│   ├── layouts/      # Peruspohja
│   ├── i18n/         # Kielikohtaiset tekstit, kuvat ja reitit
│   ├── actions/      # Yhteydenottolomakkeen toiminto
│   └── server/mailer # Lähetys Resendin API:n kautta
├── public/           # Kuvat, sääntöjen PDF:t ja peli (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Asetukset

### Ympäristömuuttujat

Luo tiedosto `unoregler-web/.env` (git ohittaa sen):

| Muuttuja | Käyttötarkoitus |
|----------|-----|
| `RESEND_API_KEY` | Resendin API-avain |
| `FROM_EMAIL` | Viestien lähettäjä |
| `TO_EMAIL` | Viestien vastaanottaja |

Koodi lukee ne `import.meta.env`-oliosta, jonka Vite ratkaisee käännösvaiheessa: muuttujien täytyy olla saatavilla komennon `pnpm build` aikana. Avain voi päätyä hakemistoon `dist/`, joten älä julkaise sitä kansiota.

### Kielet

Sivusto on saatavilla 13 kielellä. Ruotsi on oletuskieli, eikä sillä ole etuliitettä URL-osoitteessa.

| Kieli | Koodi | URL |
|--------|--------|-----|
| Ruotsi | `sv` | `/` |
| Norja | `no` | `/no/` |
| Tanska | `da` | `/da/` |
| Suomi | `fi` | `/fi/` |
| Englanti | `en` | `/en/` |
| Espanja | `es` | `/es/` |
| Saksa | `de` | `/de/` |
| Ranska | `fr` | `/fr/` |
| Portugali | `pt` | `/pt/` |
| Brasilian portugali | `br` | `/br/` |
| Italia | `it` | `/it/` |
| Hollanti | `nl` | `/nl/` |
| Kreikka | `gr` | `/gr/` |

Jokaisella kielellä on etusivu, usein kysytyt kysymykset, yhteydenotto ja peli. Blogi on vain ruotsiksi.

Tekstit muutetaan hakemistossa `unoregler-web/src/i18n/`:

| Tiedosto | Sisältö |
|---------|-----------|
| `pages/<koodi>.json` | Neljän sivun tekstit |
| `ui.ts` | Valikko, lomake, pelin säännöt ja kieliluettelo |
| `images.ts` | Kunkin kielen kuvitukset ja PDF |
| `routes.ts` | Kielen mukaan vaihtuvat URL-osoitteet |

Jos jokin teksti puuttuu joltain kieleltä, se näytetään ruotsiksi.

## Huomautukset ja rajoitukset

- Blogi (`/blog`) on kirjoitettu `.astro`-sivuina.
- Sivustokartta luodaan käännöksen yhteydessä paketilla `@astrojs/sitemap`.
- Äidinkieliset puhujat eivät ole tarkistaneet käännöksiä.
- Joidenkin kuvien teksti on vain ruotsiksi.
- Automaattisia testejä ei ole.
