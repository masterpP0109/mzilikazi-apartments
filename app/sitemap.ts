import { guideArticles, itineraries } from "@/lib/planning";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { publishedAccommodations } from "@/lib/property";
import { experiences } from "@/lib/experience-content";
export default function sitemap(): MetadataRoute.Sitemap {
  const highPriority = new Set([
    "/apartments",
    "/offers",
    "/offers/december-accommodation-special",
  ]);
  const midPriority = new Set([
    "/transfers",
    "/experiences",
    "/family-group-accommodation-victoria-falls",
    "/corporate-stays-victoria-falls",
    "/victoria-falls",
    "/plan",
  ]);

  const paths = [
    "",
    "/apartments",
    "/offers",
    "/offers/december-accommodation-special",
    "/transfers",
    "/experiences",
    "/victoria-falls",
    "/faq",
    "/plan",
    "/our-story",
    ...guideArticles.map((a) => "/victoria-falls/" + a.slug),
    ...itineraries.map((i) => "/plan/itineraries/" + i.id),
    "/contact",
    "/family-group-accommodation-victoria-falls",
    "/corporate-stays-victoria-falls",
    ...publishedAccommodations.map((a) => "/apartments/" + a.slug),
    ...experiences
      .filter((e) => e.enabled)
      .map((e) => "/experiences/" + e.slug),
  ];

  return paths.map((path) => ({
    url: SITE_URL + path,
    changeFrequency: "monthly",
    priority:
      path === ""
        ? 1.0
        : highPriority.has(path)
          ? 0.9
          : path.startsWith("/apartments/") || midPriority.has(path)
            ? 0.8
            : 0.7,
  }));
}
