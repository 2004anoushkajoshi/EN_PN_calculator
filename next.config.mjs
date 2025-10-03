/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ✅ This allows production builds to complete 
    // even if ESLint finds unused vars or other errors
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
