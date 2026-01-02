// // @ts-check
// import { defineConfig, envField } from 'astro/config';

// //Con esta configuración deja de ser una web 100% estática para permitir
// import node from '@astrojs/node';

// import sitemap from "@astrojs/sitemap";

// import cloudflare from "@astrojs/cloudflare";

// // https://astro.build/config
// export default defineConfig({

//     i18n: {
//         defaultLocale: "sv",
//         locales: ["sv", "da", "fi", "en", "es", "de", "fr", "pt", "br", "it", "nl", "gr", "no"],
//         routing: {
//             prefixDefaultLocale: false,
//         }
//     },

//     // output: 'static',
//     output: 'server', // Habilita SSR por defecto
//     adapter: cloudflare(),

//     env: {
//         schema: {
//             RESEND_API_KEY: envField.string({
//                 context: 'server',
//                 access: 'secret',
//                 optional: false,
//                 default: 'INFORM_VALID_TOKEN'
//             }),
//             FROM_EMAIL: envField.string({
//                 context: 'server',
//                 access: 'secret',
//                 optional: false,
//                 default: 'INFORM_VALID_EMAIL'
//             }),
//             TO_EMAIL: envField.string({
//                 context: 'server',
//                 access: 'secret',
//                 optional: false,
//                 default: 'INFORM_VALID_EMAIL'
//             }),
//         },
//     },
//     site: "https://unoregler.com/",
//     integrations: [
//         sitemap({
//             xslURL: "/sitemap.xsl",
//             // i18n: {
//             //     defaultLocale: "sv",
//             //     locales: {
//             //         en: "en-US",
//             //         es: "es-ES",
//             //         de: "de-DE",
//             //         fr: "fr-FR",
//             //         pt: "pt-PT",
//             //         br: "pt-BR",
//             //         it: "it-IT",
//             //         nl: "nl-NL",
//             //         gr: "el-GR",
//             //         fi: "fi-FI",
//             //         da: "da-DK",
//             //     }
//             // }
//         }
//         )],
// });

// @ts-check
import { defineConfig, envField } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  i18n: {
    defaultLocale: "sv",
    locales: ["sv", "da", "fi", "en", "es", "de", "fr", "pt", "br", "it", "nl", "gr", "no"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  output: "server",
  adapter: cloudflare(),

  env: {
    schema: {
      RESEND_API_KEY: envField.string({
        context: "server",
        access: "secret",
        optional: false,
        default: "INFORM_VALID_TOKEN",
      }),
      FROM_EMAIL: envField.string({
        context: "server",
        access: "secret",
        optional: false,
        default: "INFORM_VALID_EMAIL",
      }),
      TO_EMAIL: envField.string({
        context: "server",
        access: "secret",
        optional: false,
        default: "INFORM_VALID_EMAIL",
      }),
    },
  },

  site: "https://unoregler.com/",
  integrations: [sitemap({ xslURL: "/sitemap.xsl" })],
});
