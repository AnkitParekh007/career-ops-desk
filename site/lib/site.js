import { LOCALES, DEFAULT_LOCALE, OG_LOCALE, localizePath } from "@/i18n/config";

// Site-wide constants and the metadata helper every page uses.
export const SITE_URL = "https://ankitparekh007.github.io/career-ops-desk";
export const BASE = "/career-ops-desk";
export const REPO = "https://github.com/AnkitParekh007/career-ops-desk";
export const SITE_NAME = "career-ops desk";
export const VERSION = "0.1.0";
export const OG_IMAGE = `${SITE_URL}/og.png`;
export const DOWNLOADS = {
  macArm: `${REPO}/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg`,
  macIntel: `${REPO}/releases/latest/download/career-ops-desk-macos-intel.dmg`,
  windows: `${REPO}/releases/latest/download/career-ops-desk-windows-x64-setup.exe`,
};

// [group key, [[path, page key]]]; labels live in messages/<locale>.json under ui.groups / ui.pages.
export const DOCS_NAV = [
  ["start", [["/docs/", "index"], ["/docs/install-macos/", "install-macos"], ["/docs/install-windows/", "install-windows"], ["/docs/setup-wizard/", "setup-wizard"]]],
  ["using", [["/docs/ai-assistants/", "ai-assistants"], ["/docs/your-files/", "your-files"], ["/docs/pdfs/", "pdfs"], ["/docs/troubleshooting/", "troubleshooting"], ["/docs/faq/", "faq"]]],
  ["hood", [["/docs/architecture/", "architecture"], ["/docs/security/", "security"], ["/docs/build-from-source/", "build-from-source"]]],
];

// Every page's <head>: absolute canonical, Open Graph and Twitter card.
export function pageMeta({ title, description, path, noindex = false, docs = false, locale = DEFAULT_LOCALE }) {
  const url = SITE_URL + localizePath(path, locale);
  const languages = Object.fromEntries([...LOCALES.map((l) => [l, SITE_URL + localizePath(path, l)]), ["x-default", SITE_URL + path]]);
  return {
    title: { absolute: title },
    description,
    // noindex pages (the 404) get no canonical; Next adds the noindex tag itself.
    ...(noindex ? {} : { alternates: { canonical: url, languages }, robots: { index: true, follow: true, "max-image-preview": "large" } }),
    openGraph: {
      type: docs ? "article" : "website",
      url, title, description,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "career-ops desk: career-ops without the terminal" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
