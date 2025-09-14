/** @type {"import('next').NextConfig"} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/(.*)', headers: [{ key: 'X-Frame-Options', value: 'DENY' }, { key: 'X-Content-Type-Options', value: 'nosniff' }] }];
  },
  env: {
    SITE_NAME: 'BKN LLC',
    SITE_URL: process.env.SITE_URL || 'https://bknllc.com',
  },
};
module.exports = nextConfig;
