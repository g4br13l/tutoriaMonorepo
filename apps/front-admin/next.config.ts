import type { NextConfig } from 'next'



const nextConfig: NextConfig = {
  reactStrictMode: false,
  reactCompiler: false, // TODO: Make it true
  transpilePackages: [
    /* '@repo/ui',
    '@repo/core',
    '@repo/infra', */
    '@radix-ui/react-dialog',
    '@radix-ui/react-separator',
    '@radix-ui/react-tooltip',
    '@radix-ui/react-slot',
  ],
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  experimental: {
    browserDebugInfoInTerminal: true,
  },
  // Force polling for file watching on Windows (helps with HMR issues)
  /* webpack: (config) => {

    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 300,
    }
    return config
  }, */
}

export default nextConfig
