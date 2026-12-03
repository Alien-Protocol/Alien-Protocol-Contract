import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generated Stellar SDK clients import sibling TypeScript files with .js suffixes.
  experimental: { extensionAlias: { ".js": [".ts", ".tsx", ".js"] } },
  outputFileTracingRoot: process.cwd(),
  transpilePackages: ["@creit.tech/stellar-wallets-kit"],
};

export default nextConfig;
