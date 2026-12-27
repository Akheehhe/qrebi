/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // the whole photo set is local and already sized for the layout
    formats: ['image/avif', 'image/webp'],
  },
  // Photos and logos change by getting a new name, so browsers may keep them for a month.
  async headers() {
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
    ]
  },
  // Short, permanent links for printed QR codes. The destination can change without reprinting.
  async redirects() {
    return [
      // One address for every page: www goes to the plain domain. The payment
      // screens and printed short links stay exactly where they are.
      {
        source: '/:path((?!pay(?:/|$)|sarke|api/|_next/|img/|og/).*)',
        has: [{ type: 'host', value: 'www.qrebi.ge' }],
        destination: 'https://qrebi.ge/:path',
        permanent: true,
      },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/sarke', destination: 'https://menu.qrebi.ge/r/sarke', permanent: false },
    ]
  },
}

export default nextConfig
