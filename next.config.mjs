/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "drive.google.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  experimental: {
    // `getContent()` reads data/content.json at request time through a path
    // built with process.cwd(), which Next's static tracer cannot follow. Name
    // the file explicitly so it ships inside the serverless bundles that need
    // it; without this the home page and /api/content throw ENOENT on Vercel.
    outputFileTracingIncludes: {
      "/": ["./data/content.json"],
      "/gallery": ["./data/content.json"],
      "/api/content": ["./data/content.json"],
    },
  },
};

export default nextConfig;
