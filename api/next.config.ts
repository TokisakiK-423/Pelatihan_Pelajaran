import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.imgflip.com',
        pathname: '/7f9vxf.jpg',
      },
    ],
  },
};

export default nextConfig;
