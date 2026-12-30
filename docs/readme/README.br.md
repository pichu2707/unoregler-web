# unoregler-web

[Español](../../README.md) · [Svenska](README.sv.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [English](README.en.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português](README.pt.md) · **Português (Brasil)** · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Ελληνικά](README.gr.md)

Código do [unoregler.com](https://unoregler.com/), um site multilíngue sobre as regras do jogo UNO, com perguntas frequentes, blog, formulário de contato e um jogo no navegador. Ele é feito com Astro e renderizado no servidor no Cloudflare Workers.

A aplicação fica na pasta [`unoregler-web/`](../../unoregler-web/).

![Página inicial em espanhol](../screenshots/home-es.webp)

## Capturas de tela

| Página inicial em sueco | Página inicial em inglês |
|-----------------|------------------|
| ![Página inicial em sueco](../screenshots/home.webp) | ![Página inicial em inglês](../screenshots/home-en.webp) |

| Jogo online | Aviso de próximos jogos |
|----------------|--------------------------|
| ![Página do jogo](../screenshots/play.webp) | ![Aviso de que não há mais jogos por enquanto](../screenshots/more-games.webp) |

<details>
<summary>Versão para celular</summary>

<img src="../screenshots/mobile.webp" alt="Página inicial no celular" width="320">

</details>

## Requisitos

- Node.js `18.20.8`, `^20.3.0` ou `>=22` (exigência do Astro 5)
- [pnpm](https://pnpm.io/)
- Conta no [Resend](https://resend.com/) para o formulário de contato
- Conta na Cloudflare para fazer o deploy

## Instalação

```bash
git clone https://github.com/pichu2707/unoregler-web.git
cd unoregler-web/unoregler-web
pnpm install
```

Se o pnpm terminar com `ERR_PNPM_IGNORED_BUILDS`, execute `pnpm approve-builds` para autorizar os scripts de `esbuild`, `sharp` e `workerd`.

## Uso

| Comando | Ação |
|---------|--------|
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm build` | Gera o build em `dist/` |
| `npx wrangler dev` | Testa o build como um Worker |
| `npx wrangler deploy` | Faz o deploy com a configuração do `wrangler.jsonc` |

## Estrutura

```text
unoregler-web/
├── src/
│   ├── pages/        # Rotas: sueco na raiz e uma pasta por idioma
│   ├── components/   # Componentes Astro; modelos de página em pages/
│   ├── layouts/      # Modelo base
│   ├── i18n/         # Textos, imagens e rotas por idioma
│   ├── actions/      # Ação do formulário de contato
│   └── server/mailer # Envio pela API da Resend
├── public/           # Imagens, PDF das regras e jogo (public/game/)
├── astro.config.mjs
└── wrangler.jsonc
```

## Configuração

### Variáveis de ambiente

Crie o arquivo `unoregler-web/.env` (ignorado pelo git):

| Variável | Uso |
|----------|-----|
| `RESEND_API_KEY` | Chave da API do Resend |
| `FROM_EMAIL` | Remetente das mensagens |
| `TO_EMAIL` | Destinatário das mensagens |

O código lê essas variáveis com `import.meta.env`, que o Vite resolve no momento do build: elas precisam estar disponíveis durante o `pnpm build`. A chave pode acabar incluída em `dist/`, então não publique essa pasta.

### Idiomas

O site está disponível em 13 idiomas. O sueco é o idioma padrão e não leva prefixo na URL.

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
| Holandês | `nl` | `/nl/` |
| Grego | `gr` | `/gr/` |

Cada idioma tem página inicial, perguntas frequentes, contato e jogo. O blog está disponível só em sueco.

Onde alterar os textos, dentro de `unoregler-web/src/i18n/`:

| Arquivo | Conteúdo |
|---------|-----------|
| `pages/<código>.json` | Textos das quatro páginas |
| `ui.ts` | Menu, formulário, regras do jogo e lista de idiomas |
| `images.ts` | Ilustrações e PDF de cada idioma |
| `routes.ts` | URLs que mudam de acordo com o idioma |

Se faltar um texto em algum idioma, ele aparece em sueco.

## Observações e limitações

- O blog (`/blog`) é escrito como páginas `.astro`.
- O sitemap é gerado no build com `@astrojs/sitemap`.
- As traduções não foram revisadas por falantes nativos.
- O texto de algumas imagens está só em sueco.
- Não há testes automatizados.
