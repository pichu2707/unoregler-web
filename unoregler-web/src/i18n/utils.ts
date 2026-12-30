import { labels } from "./ui";

const defaultLanguage = "sv"

export function useTranslations(lang: keyof typeof labels) {
  return function t(key: keyof typeof labels[typeof defaultLanguage]) {
    return labels[lang]?.[key] || labels[defaultLanguage][key];
  }
}