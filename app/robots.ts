import type { MetadataRoute } from "next"

const BASE_URL = "https://www.firstiefirearms.com"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /_next/ must stay crawlable: it serves the JS, CSS, fonts, and
        // optimized images Google needs to render pages.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
