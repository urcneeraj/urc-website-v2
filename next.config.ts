import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

/** Lockfile in a parent folder (e.g. user home) makes Turbopack pick the wrong root; pin it to this app. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  async redirects() {
    // Preserve legacy links in bookmarked pages and shared product materials.
    return [
      ["/assets/Serving_bot%20360.avi", "/assets/serving-bot-360-main.mp4"],
      [
        "/assets/Version_4_2026-Feb-21_02-33-14PM-000_CustomizedView15451423060.png",
        "/assets/Gemini_Generated_Image_t0u4pvt0u4pvt0u4.png",
      ],
      [
        "/assets/Version_4_2026-Feb-21_04-23-21PM-000_CustomizedView23273657020.png",
        "/assets/Gemini_Generated_Image_rttfkprttfkprttf.png",
      ],
      [
        "/assets/Version_4_2026-Feb-21_04-25-36PM-000_CustomizedView51850991782.png",
        "/assets/Gemini_Generated_Image_33kvc533kvc533kv.png",
      ],
      [
        "/assets/Version_4_2026-Feb-21_06-23-11PM-000_CustomizedView27146563509.png",
        "/assets/Gemini_Generated_Image_4wkwsm4wkwsm4wkw.png",
      ],
      [
        "/assets/Version_4_2026-Feb-25_09-46-42AM-000_CustomizedView46779907477.png",
        "/assets/Gemini_Generated_Image_unnu4ounnu4ounnu.png",
      ],
      [
        "/assets/Version_4_2026-Mar-20_02-43-14PM-000_CustomizedView36561767732.png",
        "/assets/Gemini_Generated_Image_e1q730e1q730e1q7.png",
      ],
      [
        "/assets/Version_4_2026-Mar-20_02-46-12PM-000_CustomizedView8721837951.png",
        "/assets/Gemini_Generated_Image_7seurf7seurf7seu.png",
      ],
      ["/assets/urc_robot_j%26k_V4.pdf", "/contact?topic=investor"],
      [
        "/assets/v5.pdf",
        "https://raw.githubusercontent.com/urcneeraj/urcrobotics.github.io/main/v5.pdf",
      ],
      [
        "/assets/x40-unmatched-cleaning-card.png",
        "/assets/Gemini_Generated_Image_7seurf7seurf7seu.png",
      ],
      [
        "/assets/x40-warehouse-aisle-gallery.png",
        "/assets/Gemini_Generated_Image_7seurf7seurf7seu.png",
      ],
    ].map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
  output: "standalone",
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "recharts",
      "@phosphor-icons/react",
    ],
  },
  turbopack: {
    root: projectRoot,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "github.com" },
    ],
  },
};

export default nextConfig;
