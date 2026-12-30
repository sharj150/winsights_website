/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Pages named page.preview.tsx are only built on the preview website, never on the live site (same test as lib/preview.ts).
  pageExtensions: process.env.VERCEL === '1' || process.env.SITE_PREVIEW === '1' ? ['preview.tsx', 'tsx', 'ts'] : ['tsx', 'ts'],
  images: {
    unoptimized: true, // Required for static export
  },
  // compress: true, // Not needed for static export - handled by hosting provider
  poweredByHeader: false,
  reactStrictMode: true,
  swcMinify: true,
  // Uncomment and set basePath if deploying to a subdirectory (e.g., /winsights_website)
  // basePath: '/winsights_website',
  // trailingSlash: true,
}

module.exports = nextConfig

