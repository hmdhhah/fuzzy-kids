import type { NextConfig } from "next";

const sanityProject = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  allowedDevOrigins: ["192.168.0.65"],
  images: {
    remotePatterns: [
      ...(sanityProject && sanityDataset
        ? [new URL(`https://cdn.sanity.io/images/${sanityProject}/${sanityDataset}/**`)]
        : []),
      {
        protocol: "https",
        hostname: "www.google.com",
      },
    ],
  },
};

export default nextConfig;
