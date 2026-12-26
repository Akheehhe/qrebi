/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // the whole photo set is local and already sized for the layout
    formats: ['image/avif', 'image/webp'],
  },
  // Short, permanent links for printed QR codes. The destination can change without reprinting.
  async redirects() {
    return [
      { source: '/sarke', destination: 'https://menu.qrebi.ge/r/sarke', permanent: false },
    ]
  },
}

export default nextConfig
