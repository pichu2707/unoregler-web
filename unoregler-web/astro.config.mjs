// @ts-check
import { defineConfig, envField } from 'astro/config';

//Con esta configuración deja de ser una web 100% estática para permitir
import node from '@astrojs/node';
import { Resend } from 'resend';

// https://astro.build/config
export default defineConfig({
    i18n: {
        defaultLocale: "sv",
        locales: ["sv", "da", "fi", "en", "es", "de", "fr", "pt", "br", "it", "nl", "gr"],
        routing: {
            prefixDefaultLocale: false,
        }
    },
    adapter: node(
        {
            mode: 'standalone',
        }
    ),
    env: {
        schema: {
            RESEND_API_KEY: envField.string({
                context: 'server',
                access: 'secret',
                optional: false,
                default: 'INFORM_VALID_TOKEN'
            }),
            FROM_EMAIL: envField.string({
                context: 'server',
                access: 'secret',
                optional: false,
                default: 'INFORM_VALID_EMAIL'
            }),
            TO_EMAIL: envField.string({
                context: 'server',
                access: 'secret',
                optional: false,
                default: 'INFORM_VALID_EMAIL'
            }),
        },
    },
});
