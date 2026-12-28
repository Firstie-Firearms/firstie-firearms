import type { Metadata } from "next"
import { AcademyCollectionPage } from "@/components/academy-collection-page"
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema"

const BASE_URL = "https://www.firstiefirearms.com"
const CANONICAL_URL = `${BASE_URL}/merchant-marine-academy-graduation-gifts`

const TITLE = "Merchant Marine Academy Graduation Gifts by Class Year | Firstie Firearms"
const DESCRIPTION =
  "Merchant Marine Academy graduation gifts by class year. Get design updates on made-to-order USMMA commemorative pistols for the Classes of 2028 through 2030."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL_URL,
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
    title: TITLE,
    description: DESCRIPTION,
    images: [`${BASE_URL}/opengraph-image`],
  },
}

export default function MerchantMarineAcademyGraduationGiftsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: "Merchant Marine Academy", url: CANONICAL_URL },
  ])

  return (
    <>
      <link rel="canonical" href={CANONICAL_URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <AcademyCollectionPage academy="USMMA" />
    </>
  )
}
