/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      // Product/category images uploaded by the admin (Phase 3).
      new URL("https://res.cloudinary.com/**"),
      // Placeholder photos used by the mock catalog until the API is ready.
      // `search` is omitted on purpose so Unsplash sizing params (?w=…&q=…)
      // are allowed. Remove this entry once real products come from the API.
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
