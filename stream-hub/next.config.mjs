/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
    serverActions: {
      bodySizeLimit: '2mb'
    }
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'archive.org' },
      { protocol: 'https', hostname: 'ia800201.us.archive.org' },
      { protocol: 'https', hostname: 'ia801209.us.archive.org' },
      { protocol: 'https', hostname: '**.us.archive.org' }
    ]
  }
}

export default nextConfig
