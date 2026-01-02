// @ts-check
import { defineConfig, envField } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  i18n: {
    defaultLocale: "sv",
    locales: [
      "sv",
      "da",
      "fi",
      "en",
      "es",
      "de",
      "fr",
      "pt",
      "br",
      "it",
      "nl",
      "gr",
      "no",
    ],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  // SSR para Cloudflare Workers
  output: "server",
  adapter: cloudflare(),

  // 🔑 Alias CLAVE: evita que nodemailer entre en el bundle Cloudflare
  vite: {
    resolve: {
      alias: {
        "@mailer": "/src/server/mailer/mailer.cloudflare.ts",
      },
    },
  },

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
