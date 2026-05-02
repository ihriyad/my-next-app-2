/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // "image": "https://cdn.dummyjson.com/recipe-images/1.webp",
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
        port: "",
        pathname: "**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
