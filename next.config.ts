import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/webp"], qualities: [60, 80, 90], minimumCacheTTL: 2678400, deviceSizes: [640, 828, 1080, 1440, 1920, 2560] },
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "desktop-9krige4", "desktop-9krige4.local"],
};

export default nextConfig;
