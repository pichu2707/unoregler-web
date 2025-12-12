// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    i18n: {
        defaultLocale: "sv",
        locales: ["sv", "da", "fi", "en", "es", "de", "fr", "pt", "br", "it", "nl", "gr"],
        routing: {
            prefixDefaultLocale: false,
        }
    }
});
