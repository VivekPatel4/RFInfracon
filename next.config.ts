import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  compress: true,
  images: {
    unoptimized: true,
    contentDispositionType: "inline",
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      {
        source: "/assets/images/:path*",
        destination: "/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/services/peb-steel-buildings",
        destination: "/services/pre-engineered-buildings",
        permanent: true,
      },
      {
        source: "/industrial-served",
        destination: "/industries-served",
        permanent: true,
      },
      {
        source: "/industrial-served/:slug*",
        destination: "/industries-served/:slug*",
        permanent: true,
      },
    ];
  },
  experimental: {
    optimizePackageImports: [
      "react-icons",
      "react-icons/fa",
      "react-icons/fa6",
      "react-icons/md",
      "react-icons/ri",
      "react-icons/io",
      "react-icons/io5",
      "react-icons/bi",
      "react-icons/fi",
      "react-icons/tb",
      "react-icons/go",
      "react-icons/hi",
      "react-icons/ci",
      "react-icons/gr",
      "react-icons/bs",
      "lucide-react",
      "@fortawesome/react-fontawesome",
      "@fortawesome/free-brands-svg-icons",
    ],
  },
};

export default nextConfig;
