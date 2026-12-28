import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AcademyShowcase } from "@/components/academy-showcase"
import { ACADEMY_SLUGS, academyCollectionHref } from "@/lib/academies"
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema"
import { ACADEMY_PAGE_CONTENT } from "@/lib/academy-page-content"
import { academyNames } from "@/types"

const BASE_URL = "https://www.firstiefirearms.com"

interface ReunionsPageProps {
  params: Promise<{ academy: string }>
}

export async function generateStaticParams() {
  return Object.keys(ACADEMY_SLUGS).map((academy) => ({ academy }))
}

export async function generateMetadata({ params }: ReunionsPageProps): Promise<Metadata> {
  const { academy } = await params
  const academyKey = ACADEMY_SLUGS[academy.toLowerCase()]

  if (!academyKey) {
    return { title: { absolute: "Firstie Firearms" } }
  }

  const academyName = academyNames[academyKey]
  const shortAcademyName = ACADEMY_PAGE_CONTENT[academyKey].breadcrumbLabel.replace(/^United States /, "")
  const title = `${shortAcademyName} Reunion Pistol | Firstie Firearms`
  const description = `Get updates on the ${academyName} Reunions commemorative pistol, a made-to-order gift honoring the milestone reunion years of service academy graduates.`
  const canonicalUrl = `${BASE_URL}/${academy.toLowerCase()}/reunions`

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

export default async function ReunionsPage({ params }: ReunionsPageProps) {
  const { academy } = await params
  const academyKey = ACADEMY_SLUGS[academy.toLowerCase()]

  if (!academyKey) {
    notFound()
  }

  const academyName = academyNames[academyKey]
  const canonicalUrl = `${BASE_URL}/${academy.toLowerCase()}/reunions`
  const h1 = `${academyName} Reunions Commemorative Pistol`
  const collectionHref = academyCollectionHref(academyKey)
  // Short breadcrumb label ("Naval Academy") — kept in sync with the label
  // shown on the academy's own collection page breadcrumb.
  const breadcrumbAcademyLabel = ACADEMY_PAGE_CONTENT[academyKey].breadcrumbLabel

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: breadcrumbAcademyLabel, href: collectionHref },
    { label: "Reunions" },
  ]

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: breadcrumbAcademyLabel, url: `${BASE_URL}${collectionHref}` },
    { name: "Reunions", url: canonicalUrl },
  ])

  return (
    <>
      <link rel="canonical" href={canonicalUrl} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AcademyShowcase
        academy={academyKey}
        classYear="Class of 2030"
        h1={h1}
        pageTitle="Reunions"
        breadcrumbItems={breadcrumbItems}
      />
    </>
  )
}
