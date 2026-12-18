/**
 * Frontend talks to the backend through Next.js rewrites, so the browser only
 * ever calls the origin it was served from (/api/* and /socket.io/*). That keeps
 * cookies/CORS out of the picture and makes the app work behind any proxy.
 *
 * Override the target with BACKEND_ORIGIN (build/runtime env) when the API lives
 * on another host, e.g. BACKEND_ORIGIN=http://backend:4000 inside docker.
 */
const backendOrigin = (process.env.BACKEND_ORIGIN || process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:4000')
  .replace(/\/+$/, '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // avoid double socket connections in dev
  poweredByHeader: false,
  // Socket.IO always calls "/socket.io/" with a trailing slash — keep it as-is
  // instead of letting Next 308-redirect it (WebSocket upgrades cannot follow redirects).
  skipTrailingSlashRedirect: true,
  productionBrowserSourceMaps: false,

  // the browser cannot see BACKEND_ORIGIN (it is a server-side rewrite target),
  // so expose it as a hint: the offline banners print where they tried to connect.
  env: { NEXT_PUBLIC_SERVER_HINT: backendOrigin },

  // `next build` (CI / verification) writes to a separate dir so it can never
  // clobber the running dev server's .next/dev state — that used to leave the
  // preview serving HTML whose CSS chunks 404'd.
  distDir: process.env.NEXT_DIST_DIR || '.next',

  // the dev server is often opened through a preview/proxy host (e2b preview, tunnel…)
  // don't drop generated AGENTS.md files into the repo on every `next dev`
  agentRules: false,

  allowedDevOrigins: (process.env.ALLOWED_DEV_ORIGINS || 'localhost,127.0.0.1,*.e2b.app,*.zai-ai.site')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean),

  async rewrites() {
    return [
      { source: '/api/:path*', destination: `${backendOrigin}/api/:path*` },
      { source: '/socket.io', destination: `${backendOrigin}/socket.io/` },
      { source: '/socket.io/:path*', destination: `${backendOrigin}/socket.io/:path*` },
    ]
  },
}

export default nextConfig
