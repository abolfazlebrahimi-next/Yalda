/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // avoid double socket connections in dev
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
}

export default nextConfig
