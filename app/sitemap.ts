import type { MetadataRoute } from "next";
import { services } from "@/data/services";

const siteUrl = "https://bostonxmarketing.com";

const staticPaths = [
  "/",
  "/about",
  "/services",
  "/work",
  "/insights",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/unsubscribe",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticPaths.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1 : 0.7,
  }));

  const serviceEntries = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...serviceEntries];
}