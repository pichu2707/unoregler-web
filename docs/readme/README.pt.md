# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **Português** · [Português (Brasil)](README.br.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Código de [unoregler.com](https://unoregler.com/), um site multilingue sobre as regras do jogo UNO, com perguntas frequentes, blogue, formulário de contacto e um jogo no navegador. É feito com Astro e renderizado no servidor em Cloudflare Workers.

A aplicação está na pasta [`unoregler-web/`](../../unoregler-web/).

![Página inicial em espanhol](../screenshots/home-es.webp)

## Capturas de ecrã

| Página inicial em sueco | Página inicial em inglês |
|-----------------|------------------|
| ![Página inicial em sueco](../screenshots/home.webp) | ![Página inicial em inglês](../screenshots/home-en.webp) |

| Jogo online | Aviso de próximos jogos |
|----------------|--------------------------|
| ![Página do jogo](../screenshots/play.webp) | ![Aviso de que não há mais jogos por enquanto](../screenshots/more-games.webp) |

<details>
<summary>Versão móvel</summary>

<img src="../screenshots/mobile.webp" alt="Página inicial no telemóvel" width="320">

</details>

## Requisitos

- Node.js `18.20.8`, `^20.3.0` ou `>=22` (requisito do Astro 5)
- [pnpm](https://pnpm.io/)
- Conta no [Resend](https://resend.com/) para o formulário de contacto
- Conta Cloudflare para publicar

## Instalação

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Se o pnpm terminar com `ERR_PNPM_IGNORED_BUILDS`, execute `pnpm approve-builds` para autorizar os scripts de `esbuild`, `sharp` e `workerd`.

## Utilização

| Comando | Ação |
|---------|--------|
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm build` | Compila para `dist/` |
| `npx wrangler dev` | Testa a compilação como Worker |
| `npx wrangler deploy` | Publica com a configuração de `wrangler.jsonc` |

## Estrutura

```text
unoregler-web/
├── src/
│   ├── pages/        # Rotas: sueco na raiz e uma pasta por idioma
│   ├── components/   # Componentes Astro; modelos de página em pages/
│   ├── layouts/      # Modelo base
│   ├── i18n/         # Textos, imagens e rotas por idioma
│   ├── actions/      # Ação do formulário de contacto
│   └── server/mailer # Envio através da API da Resend
├── public/           # Imagens, PDF das regras e jogo (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Configuração

### Variáveis de ambiente

Crie `unoregler-web/.env` (ignorado pelo git):

| Variável | Utilização |
|----------|-----|
| `RESEND_API_KEY` | Chave da API do Resend |
| `FROM_EMAIL` | Remetente das mensagens |
| `TO_EMAIL` | Destinatário das mensagens |

O código lê-as com `import.meta.env`, que o Vite resolve na compilação: têm de estar disponíveis durante o `pnpm build`. A chave pode ficar incluída em `dist/`, por isso não publique essa pasta.

### Idiomas

O site está disponível em 13 idiomas. O sueco é o idioma predefinido e não leva prefixo no URL.

| Idioma | Código | URL |
|--------|--------|-----|
| Sueco | `sv` | `/` |
| Norueguês | `no` | `/no/` |
| Dinamarquês | `da` | `/da/` |
| Finlandês | `fi` | `/fi/` |
| Inglês | `en` | `/en/` |
| Espanhol | `es` | `/es/` |
| Alemão | `de` | `/de/` |
| Francês | `fr` | `/fr/` |
| Português | `pt` | `/pt/` |
| Português do Brasil | `br` | `/br/` |
| Italiano | `it` | `/it/` |
| Neerlandês | `nl` | `/nl/` |
| Grego | `gr` | `/gr/` |

Cada idioma tem página inicial, perguntas frequentes, contacto e jogo. O blogue está apenas em sueco.

Onde se alteram os textos, dentro de `unoregler-web/src/i18n/`:

| Ficheiro | Conteúdo |
|---------|-----------|
| `pages/<código>.json` | Textos das quatro páginas |
| `ui.ts` | Menu, formulário, regras do jogo e lista de idiomas |
| `images.ts` | Ilustrações e PDF de cada idioma |
| `routes.ts` | URL que mudam consoante o idioma |

Se faltar um texto num idioma, é apresentado em sueco.

## Notas e limitações

- O blogue (`/blog`) está escrito como páginas `.astro`.
- O sitemap é gerado na compilação com `@astrojs/sitemap`.
- As traduções não foram revistas por falantes nativos.
- O texto de algumas imagens está apenas em sueco.
- Não há testes automatizados.
