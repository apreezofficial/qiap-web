/** @type {import('next').NextConfig} */

// Default: a normal Next.js server build (`next build` then `next start`). Every page is still
// prerendered at build time, so visitors get static HTML either way. Hosts that spot
// `output: "export"` (Pxxl) swap in their own static server, which is the one that crashed, so we
// only export when asked: QIAP_STATIC=1 (CI does this to publish the ./out folder).
const staticExport = process.env.QIAP_STATIC === "1";

const nextConfig = {
  ...(staticExport ? { output: "export" } : {}),
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
