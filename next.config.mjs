/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the old *.html URLs working (e.g. /about.html -> /about)
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(about|services|products|quality|sustainability|contact).html', destination: '/:page', permanent: true },
    ];
  },
};

export default nextConfig;
