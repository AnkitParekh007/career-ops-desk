import { Instrument_Serif, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME, REPO, BASE } from "@/lib/site";
import "./site.css";

// Fonts are downloaded at build time and served from this site: no requests to Google.
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  applicationName: SITE_NAME,
  authors: [{ name: "Ankit Parekh", url: "https://github.com/AnkitParekh007" }],
  creator: "Ankit Parekh",
  keywords: ["career-ops", "career-ops desktop app", "AI job search", "job search agent", "Claude Code", "Tauri", "macOS", "Windows", "open source"],
  icons: {
    icon: [{ url: `${BASE}/assets/img/icon.svg`, type: "image/svg+xml" }, { url: `${BASE}/icon-192.png`, sizes: "192x192", type: "image/png" }],
    apple: `${BASE}/apple-touch-icon.png`,
  },
  manifest: `${BASE}/manifest.webmanifest`,
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e9" },
    { media: "(prefers-color-scheme: dark)", color: "#14110e" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Applied before first paint so the saved theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem("cod-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;var p=location.pathname.split("/"),l=p[1]==="career-ops-desk"?p[2]:p[1];if(/^(es|fr|de|pt|it|zh|tr)$/.test(l))document.documentElement.lang=l==="zh"?"zh-Hans":l;}catch(e){}document.documentElement.classList.add("js");})();`;

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL + "/",
  inLanguage: "en",
  publisher: { "@type": "Person", name: "Ankit Parekh", url: "https://github.com/AnkitParekh007" },
  sameAs: [REPO],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={website} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="grain" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
