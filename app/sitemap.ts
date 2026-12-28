import type { MetadataRoute } from "next"
import { ACADEMY_COLLECTION_SLUGS, ACADEMY_SLUGS, getAcademyClassYears } from "@/lib/academies"

const BASE_URL = "https://www.firstiefirearms.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/heritage`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ]

  // Permanent academy evergreen pages — the parent page for every
  // class-year product page beneath them, so they get the highest
  // priority after the homepage.
  const academyCollectionRoutes: MetadataRoute.Sitemap = Object.values(ACADEMY_COLLECTION_SLUGS).map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }))

  const academyRoutes: MetadataRoute.Sitemap = Object.entries(ACADEMY_SLUGS).flatMap(([slug, academyKey]) =>
    getAcademyClassYears(academyKey).map((year) => ({
      url: `${BASE_URL}/${slug}/${year}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      // Class of 2027 pages are the current flagship — highest priority
      priority: year === "2027" ? 0.9 : 0.5,
    })),
  )

  const reunionRoutes: MetadataRoute.Sitemap = Object.keys(ACADEMY_SLUGS).map((slug) => ({
    url: `${BASE_URL}/${slug}/reunions`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...academyCollectionRoutes, ...academyRoutes, ...reunionRoutes]
}
