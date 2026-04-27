import path from 'path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: __dirname,
  },
  webpack: (config) => {
    if (config.resolve?.alias) {
      config.resolve.alias['@'] = path.resolve(__dirname);
    }
    return config;
  },
};

export default nextConfig;
