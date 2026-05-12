/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'radius-ois.ai',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/release-note-new', destination: '/release-notes', permanent: true },
      { source: '/casestudy/:slug*', destination: '/customer-stories/:slug*', permanent: true },
      { source: '/open-roles', destination: '/careers', permanent: true },
      { source: '/open-roles/:slug*', destination: '/careers/:slug*', permanent: true },
      { source: '/plans-and-pricing', destination: '/pricing', permanent: true },
      { source: '/blog/:slug*', destination: '/blog/:slug*', permanent: false },
    ];
  },
};

module.exports = nextConfig;
