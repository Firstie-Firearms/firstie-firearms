import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AcademyShowcase } from "@/components/academy-showcase"
import {
  ACADEMY_SLUGS,
  academyCollectionHref,
  classYearLabel,
  getAcademyClassYears,
  isAcademyClassYear,
  isOrderableClass,
} from "@/lib/academies"
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema"
import { ACADEMY_PAGE_CONTENT } from "@/lib/academy-page-content"
import { academyNames, type Academy } from "@/types"

const BASE_URL = "https://www.firstiefirearms.com"

interface AcademyPageProps {
  params: Promise<{ academy: string; year: string }>
}

// Per-page SEO copy — unique titles and descriptions for each academy/year combo.
function getPageSeo(academyKey: string, year: string): { title: string; description: string; h1: string } {
  // Title status follows the shared availability helper, so an edition's
  // title switches from "Design Updates" automatically once it is orderable.
  const title = isOrderableClass(academyKey as Academy, year)
    ? `${academyKey} Class of ${year} Commemorative Pistol | Firstie Firearms`
    : `${academyKey} Class of ${year} Design Updates | Firstie Firearms`

  if (academyKey === "USNA" && year === "2027") {
    return {
      title,
      description:
        "Discover the made-to-order USNA Class of 2027 commemorative GLOCK 19X V, featuring class-inspired engraving, custom Cerakote, and a two-level presentation case.",
      h1: "USNA Class of 2027 Commemorative GLOCK 19X V",
    }
  }
  if (academyKey === "USMA" && year === "2027") {
    return {
      title,
      description:
        "Discover the made-to-order USMA Class of 2027 commemorative GLOCK 19X V, a West Point graduation gift inspired by the traditions of the Long Gray Line.",
      h1: "United States Military Academy Class of 2027 Commemorative GLOCK 19X V",
    }
  }
  if (academyKey === "USAFA" && year === "2027") {
    return {
      title,
      description:
        "Discover the made-to-order USAFA Class of 2027 commemorative GLOCK 19X V, a graduation and commissioning gift inspired by Air Force Academy traditions.",
      h1: "USAFA Class of 2027 Commemorative GLOCK 19X V",
    }
  }
  const label = classYearLabel(year)
  const academyName = academyNames[academyKey as keyof typeof academyNames] ?? academyKey
  return {
    title,
    description: `Get design and release updates for the ${academyName} Class of ${year} commemorative pistol, a made-to-order graduation gift.`,
    h1: `${academyName} ${label} Commemorative Pistol`,
  }
}

export async function generateStaticParams() {
  return Object.entries(ACADEMY_SLUGS).flatMap(([academy, academyKey]) =>
    getAcademyClassYears(academyKey).map((year) => ({ academy, year })),
  )
}

export async function generateMetadata({ params }: AcademyPageProps): Promise<Metadata> {
  const { academy, year } = await params
  const academyKey = ACADEMY_SLUGS[academy.toLowerCase()]

  if (!academyKey || !isAcademyClassYear(academyKey, year)) {
    return { title: { absolute: "Firstie Firearms" } }
  }

  const { title, description } = getPageSeo(academyKey, year)
  const canonicalUrl = `${BASE_URL}/${academy.toLowerCase()}/${year}`

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: `${BASE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "Firstie Firearms — Commemorative Service Academy Pistols",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BASE_URL}/opengraph-image`],
    },
  }
}

export default async function AcademyPage({ params }: AcademyPageProps) {
  const { academy, year } = await params
  const academyKey = ACADEMY_SLUGS[academy.toLowerCase()]

  if (!academyKey || !isAcademyClassYear(academyKey, year)) {
    notFound()
  }

  const label = classYearLabel(year)
  const { h1 } = getPageSeo(academyKey, year)
  const canonicalUrl = `${BASE_URL}/${academy.toLowerCase()}/${year}`
  const academyName = academyNames[academyKey]
  const collectionHref = academyCollectionHref(academyKey)
  // Short breadcrumb label ("Naval Academy") — kept in sync with the label
  // shown on the academy's own collection page breadcrumb, distinct from
  // the longer SEO page <title>/<h1> copy used elsewhere on this page.
  const breadcrumbAcademyLabel = ACADEMY_PAGE_CONTENT[academyKey].breadcrumbLabel
  const classCrumbLabel = `${academy.toUpperCase()} ${label}`

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: breadcrumbAcademyLabel, href: collectionHref },
    { label: classCrumbLabel },
  ]

  // BreadcrumbList schema — always present, mirrors breadcrumbItems above
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: breadcrumbAcademyLabel, url: `${BASE_URL}${collectionHref}` },
    { name: classCrumbLabel, url: canonicalUrl },
  ])

  // Product schema for the orderable Class of 2027 products
  const productSchema =
    year === "2027"
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: h1,
          description: getPageSeo(academyKey, year).description,
          brand: { "@type": "Brand", name: "Firstie Firearms" },
          category: "Commemorative Firearms",
          url: canonicalUrl,
        }
      : null

  return (
    <>
      <link rel="canonical" href={canonicalUrl} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
      <AcademyShowcase academy={academyKey} classYear={label} h1={h1} breadcrumbItems={breadcrumbItems} />
    </>
  )
}
