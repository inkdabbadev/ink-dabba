const isProd = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  async redirects() {
    return [
      {
        // The destination blocks framing. Redirect before rendering studio chrome
        // so its authentication, camera access, and navigation run on its own origin.
        source: "/moving-help/:path*",
        destination: "https://bhuvii-village-help.vercel.app/:path*",
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Content-Security-Policy",
            value: `default-src 'self'; script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self' data:; connect-src 'self' ws: wss:; frame-src 'self' https://inkdabba-dash-nwkd.vercel.app https://aarushi1.vercel.app https://aaruflix.vercel.app https://puzzle-evidence.vercel.app https://mahima-azure.vercel.app https://sportathon-30.vercel.app https://gi-labs.vercel.app https://camaraderie-brown.vercel.app https://cys-henna.vercel.app https://hugsyyy.vercel.app; child-src 'self' https://inkdabba-dash-nwkd.vercel.app https://aarushi1.vercel.app https://aaruflix.vercel.app https://puzzle-evidence.vercel.app https://mahima-azure.vercel.app https://sportathon-30.vercel.app https://gi-labs.vercel.app https://camaraderie-brown.vercel.app https://cys-henna.vercel.app https://hugsyyy.vercel.app; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;`,
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "off",
          },
          {
            key: "Origin-Agent-Cluster",
            value: "?1",
          },
        ],
      },
      {
        source: "/image/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/logo/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },

  logging: {
    fetches: { fullUrl: false },
  },
};

export default nextConfig;
