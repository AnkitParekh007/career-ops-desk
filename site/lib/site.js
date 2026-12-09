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

export const DOCS_NAV = [
  ["Get started", [
    ["/docs/", "Quick start"],
    ["/docs/install-macos/", "Install on macOS"],
    ["/docs/install-windows/", "Install on Windows"],
    ["/docs/setup-wizard/", "The setup wizard"],
  ]],
  ["Using it", [
    ["/docs/ai-assistants/", "AI assistants & sign-in"],
    ["/docs/your-files/", "Your files"],
    ["/docs/pdfs/", "PDFs & browsers"],
    ["/docs/troubleshooting/", "Troubleshooting"],
    ["/docs/faq/", "FAQ"],
  ]],
  ["Under the hood", [
    ["/docs/architecture/", "Architecture"],
    ["/docs/security/", "Security & privacy model"],
    ["/docs/build-from-source/", "Build from source"],
  ]],
];

// Every page's <head>: absolute canonical, Open Graph and Twitter card.
export function pageMeta({ title, description, path, noindex = false, docs = false }) {
  const url = SITE_URL + path;
  return {
    title: { absolute: title },
    description,
    // noindex pages (the 404) get no canonical; Next adds the noindex tag itself.
    ...(noindex ? {} : { alternates: { canonical: url }, robots: { index: true, follow: true, "max-image-preview": "large" } }),
    openGraph: {
      type: docs ? "article" : "website",
      url, title, description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "career-ops desk: career-ops without the terminal" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
