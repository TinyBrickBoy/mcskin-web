/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-contained Build für schlanke Docker-Images.
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
