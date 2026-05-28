// import type { NextConfig } from 'next'

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'images.unsplash.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'plus.unsplash.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'tedxiitpatna.iitp.ac.in',
//       },
//     ],
//   },
// }

// export default nextConfig


import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.example.com',
      },
    ],
  },
}

export default nextConfig