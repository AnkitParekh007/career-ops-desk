// Static export for GitHub Pages, served at /career-ops-desk/.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/career-ops-desk",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
