// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;


import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    domains: [
      "images.pexels.com",         // ✅ Pexels
      "images.unsplash.com",       // (Optional) Unsplash
      "cdn.pixabay.com"            // (Optional) Pixabay
    ],
  },
}

export default nextConfig
