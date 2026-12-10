// Locales and path helpers, shared by server and client code.
// English lives at the site root; other languages under /<code>/.
export const DEFAULT_LOCALE = "en";
export const LOCALES = ["en", "es", "fr", "de", "pt", "it", "zh", "tr"];
export const OTHER_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);
export const LOCALE_NAMES = {
  en: ["English", "EN"], es: ["Español", "ES"], fr: ["Français", "FR"], de: ["Deutsch", "DE"],
  pt: ["Português", "PT"], it: ["Italiano", "IT"], zh: ["简体中文", "ZH"], tr: ["Türkçe", "TR"],
};
export const HTML_LANG = { zh: "zh-Hans" };
export const OG_LOCALE = { en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE", pt: "pt_BR", it: "it_IT", zh: "zh_CN", tr: "tr_TR" };

// "/es/docs/" -> "es"; "/docs/" -> "en"
export function localeFromPath(path = "/") {
  const seg = path.split("/")[1];
  return OTHER_LOCALES.includes(seg) ? seg : DEFAULT_LOCALE;
}
// "/es/docs/" -> "/docs/"
export function stripLocale(path = "/") {
  const l = localeFromPath(path);
  return l === DEFAULT_LOCALE ? path : path.slice(l.length + 1) || "/";
}
// ("/docs/", "es") -> "/es/docs/"
export function localizePath(path, locale) {
  if (!path.startsWith("/") || locale === DEFAULT_LOCALE) return path;
  return `/${locale}${path}`;
}
