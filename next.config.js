/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // O 16 guarda imagens otimizadas por 4 h; 60 s é o comportamento do 14.
    minimumCacheTTL: 60,
    // O 16 só aceita as qualidades listadas; a foto da página inicial usa 95.
    qualities: [75, 95],
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  async redirects() {
    return [
      // Adicionar redirects 301 aqui em migrações WordPress → Next.js.
      // Formato: { source: '/url-antiga', destination: '/url-nova', permanent: true }
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
