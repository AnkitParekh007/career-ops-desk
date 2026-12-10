// Builds a page (and its metadata) that renders content/<locale>/<slug>.jsx,
// falling back to English when a translation file is missing.
import { CONTENT } from "@/content/registry";
import { pageMeta } from "@/lib/site";
import { DEFAULT_LOCALE } from "@/i18n/config";

export function localizedPage(slug, path, opts = {}) {
  const load = (locale) => (CONTENT[slug][locale] ?? CONTENT[slug][DEFAULT_LOCALE])();
  const localeOf = async (params) => (await params)?.locale ?? DEFAULT_LOCALE;

  async function Page({ params }) {
    const { default: Content } = await load(await localeOf(params));
    return <Content />;
  }
  async function generateMetadata({ params }) {
    const locale = await localeOf(params);
    const { meta } = await load(locale);
    return pageMeta({ ...meta, path, locale, ...opts });
  }
  return { Page, generateMetadata };
}
