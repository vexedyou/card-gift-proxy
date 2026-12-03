/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/proxy/:path*',
        destination: 'https://card.gift/:path*',
      },
      {
        source: '/gift',
        destination: 'https://card.gift/product/go-to-visa-gift-card/configure?cardType=digital&cardValue=150',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/proxy/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};
module.exports = nextConfig;
