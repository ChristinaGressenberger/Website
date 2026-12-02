/** @type {import('next').NextConfig} */
const nextConfig = {
  // Node server (standalone) - content is fetched from Crystallize at request time.
  output: "standalone",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
