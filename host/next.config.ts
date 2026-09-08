import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/host",
  trailingSlash: true,
  devIndicators: false,
  allowedDevOrigins: [
    "100.110.178.91",
    "mac",
    "*.ts.net",
    "192.168.50.111",
  ],
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
