/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // 图片优化配置
  images: {
    domains: ['localhost'],
    unoptimized: true, // 静态导出时不需要优化
  },
  
  // 性能优化
  experimental: {
    // 优化包体积
    optimizePackageImports: ['echarts', 'lucide-react'],
  },
  
  // 环境变量
  env: {
    NEXT_PUBLIC_MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '',
  },
  
  // 压缩
  compress: true,
  
  // 生产环境优化
  productionBrowserSourceMaps: false,
  
  // 静态导出配置（可选）
  // output: 'export',
  // distDir: 'dist',
};

module.exports = nextConfig;
