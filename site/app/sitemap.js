import { SITE_URL, DOCS_NAV } from "@/lib/site";

export const dynamic = "force-static";

const PAGES = [
  ["/", 1.0, "weekly"],
  ["/download/", 0.9, "weekly"],
  ["/roadmap/", 0.6, "weekly"],
  ["/about/", 0.5, "monthly"],
  ["/privacy/", 0.3, "yearly"],
];

export default function sitemap() {
  const lastModified = new Date();
  const docs = DOCS_NAV.flatMap(([, items]) => items).map(([href]) => [href, href === "/docs/" ? 0.8 : 0.7, "monthly"]);
  return [...PAGES, ...docs].map(([path, priority, changeFrequency]) => ({ url: SITE_URL + path, lastModified, changeFrequency, priority }));
}
