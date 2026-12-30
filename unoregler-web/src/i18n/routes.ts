import { getRelativeLocaleUrl } from "astro:i18n";

type Page = "home" | "play" | "faq" | "contact" | "blog";

const defaultPaths: Record<Page, string> = {
  home: "/",
  play: "/spela-uno-online-gratis",
  faq: "/faq",
  contact: "/kontakt",
  blog: "/blog",
};

// Languages whose page files have a different name
const localizedPaths: Record<string, Partial<Record<Page, string>>> = {
  en: { play: "/play-uno-online", contact: "/contact" },
};

export function getPageUrl(lang: string, page: Page): string {
  // The blog only exists in Swedish, at the site root
  if (page === "blog") return defaultPaths.blog;
  return getRelativeLocaleUrl(lang, localizedPaths[lang]?.[page] ?? defaultPaths[page]);
}
