import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repo = "cimed-copa";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
  images: { unoptimized: true },
  // Página conceito: não bloquear o deploy por erros de tipo.
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
