import type { MetadataRoute } from "next";
import { SOLUTIONS } from "./lib/solutions";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/x40",
    "/serving",
    "/contact",
    ...SOLUTIONS.map((s) => "/solutions/" + s.slug),
  ].map((path) => ({ url: "https://www.urcrobotics.com" + path }));
}
