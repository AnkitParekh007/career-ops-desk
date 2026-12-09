import { BASE } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest() {
  return {
    name: "career-ops desk",
    short_name: "career-ops desk",
    description: "career-ops, without the terminal: a desktop app for macOS and Windows.",
    start_url: `${BASE}/`,
    scope: `${BASE}/`,
    display: "browser",
    background_color: "#f6f1e9",
    theme_color: "#dd7627",
    icons: [
      { src: `${BASE}/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${BASE}/icon-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${BASE}/assets/img/icon.svg`, sizes: "any", type: "image/svg+xml" },
    ],
  };
}
