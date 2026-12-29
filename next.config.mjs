/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: false,
  },
  outputFileTracingIncludes: {
    "/": ["./src/data/portfolio.json"],
    "/api/portfolio": ["./src/data/portfolio.json"],
  },
};

export default nextConfig;
