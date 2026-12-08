import type { NextConfig } from 'next';
const nextConfig: NextConfig = { output: 'export', devIndicators: false, agentRules: false, experimental: { agentUpgrade: false }, images: { unoptimized: true } };
export default nextConfig;
