/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Configure Turbopack to handle Node.js modules that Monaco Editor requires
  // This replaces the Webpack fallback configuration
  turbopack: {
    resolveAlias: {
      // Alias Node.js modules to prevent resolution in browser environment
      'fs': './turbopack-shim.js',
      'net': './turbopack-shim.js',
      'tls': './turbopack-shim.js',
    }
  }
};

export default nextConfig;