import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/**/*": ["./prisma/ket.db"],
  },
};

export default nextConfig;
