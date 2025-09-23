/** @type {import('next').NextConfig} */
const nextConfig = {
  // export: "output",
  output: "export",
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  // Add this for better static export support
  env: {
    NEXT_PUBLIC_IS_STATIC_EXPORT: "true",
  },
  reactStrictMode: false,
};

module.exports = nextConfig;
