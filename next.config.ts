import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // 优化大型包的导入，显著减少编译时间
    // 注意：@formily/* 不兼容此优化，会导致 "Class extends value undefined" 错误
    optimizePackageImports: [
      "@radix-ui/react-accordion",
      "@radix-ui/react-alert-dialog",
      "@radix-ui/react-avatar",
      "@radix-ui/react-checkbox",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-label",
      "@radix-ui/react-popover",
      "@radix-ui/react-select",
      "@radix-ui/react-tabs",
      "@radix-ui/react-tooltip",
      "@copilotkit/react-core",
      "@copilotkit/react-ui",
    ],
  },
};

export default nextConfig;
