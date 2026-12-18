import type { NextConfig } from "next";

// `GITHUB_PAGES=1 npm run build` makes a static copy in .next-pages for GitHub Pages.
const pages = process.env.GITHUB_PAGES === "1";
const base = pages ? "/kalyana-frames" : "";

const nextConfig: NextConfig = {
  ...(pages
    ? {
        output: "export",
        distDir: ".next-pages",
        basePath: base,
        trailingSlash: true,
        env: { NEXT_PUBLIC_BASE_PATH: base },
        images: { loader: "custom", loaderFile: "./image-loader.ts" },
      }
    : {
        images: { formats: ["image/webp"], qualities: [60, 80, 90], minimumCacheTTL: 2678400, deviceSizes: [640, 828, 1080, 1440, 1920, 2560] },
      }),
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "desktop-9krige4", "desktop-9krige4.local"],
};

export default nextConfig;
