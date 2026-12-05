import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// GitHub Pages serves this repo at /thesweetspotsslo. Local dev stays at /.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function nextConfig(phase: string): NextConfig {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    ...(dev
      ? {
          async rewrites() {
            return [{ source: "/dinner-api/:path*", destination: "http://127.0.0.1:3011/:path*" }];
          },
        }
      : { output: "export" }),
    basePath,
    trailingSlash: true,
    images: {
      loader: "custom",
      loaderFile: "./image-loader.ts",
    },
  };
}
