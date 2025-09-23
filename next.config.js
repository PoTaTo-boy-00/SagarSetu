/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  // Add this for better static export support
  env: {
    NEXT_PUBLIC_IS_STATIC_EXPORT: "true",
  },
};

module.exports = nextConfig;
