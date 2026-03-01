import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 1. አዲሱን remotePatterns እንጠቀማለን (ከ domains ይልቅ)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '**',
      },
    ],
    // 2. ምስሉ በ 10 ሰከንድ ውስጥ አልወርድ ብሎ ኤረር እንዳይሰጥህ 
    // ይህንን ለጊዜው መጠቀም ትችላለህ (አማራጭ ነው)
    // unoptimized: true, 
  },
};

export default nextConfig;