import sv from "./sv.json";

/** Page texts; sv.json is the reference every language file follows. */
export type PageContent = typeof sv;

// Adding <lang>.json to this folder is enough, no code change needed
const files = import.meta.glob<unknown>("./*.json", { eager: true, import: "default" });

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Objects are merged key by key; strings and lists are taken as a whole
function withFallback(base: unknown, override: unknown): unknown {
  if (!isObject(base)) return override ?? base;
  const source = isObject(override) ? override : {};
  return Object.fromEntries(
    Object.entries(base).map(([key, value]) => [key, withFallback(value, source[key])]),
  );
}

/** Texts for a language, falling back to Swedish for missing files and keys. */
export function getPageContent(lang: string): PageContent {
  return withFallback(sv, files[`./${lang}.json`]) as PageContent;
}
