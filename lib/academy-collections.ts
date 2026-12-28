import type { Academy } from "@/types"
import { academyNames } from "@/types"
import {
  ACADEMY_TO_SLUG,
  classYearLabel,
  getAcademyClassYears,
  getComingSoonLabel,
  isClassAvailable,
  isOrderableClass,
} from "@/lib/academies"

export type ClassCollectionStatus = "available" | "coming-soon"

export interface AcademyClassCollectionItem {
  academy: Academy
  classYear: string
  title: string
  description: string
  image: string
  imageAlt: string
  href: string
  status: ClassCollectionStatus
  statusLabel: string
  ctaLabel: string
}

const SHORT_NAMES: Record<Academy, string> = {
  USNA: "USNA",
  USMA: "USMA",
  USAFA: "USAFA",
  USCGA: "USCGA",
  USMMA: "USMMA",
}

/**
 * Builds the class library for a single academy from the shared CLASS_YEARS
 * list. To add a future class (e.g. Class of 2031), add its year to
 * CLASS_YEARS in lib/academies.ts — this function, and every academy page
 * that calls it, will automatically render a new card with no other code
 * changes required.
 *
 * Availability (and therefore the grayed-out preview treatment + status tag)
 * comes from the shared isClassAvailable/getComingSoonLabel helpers in
 * lib/academies.ts, so this stays perfectly in sync with the homepage,
 * collection-page hero, and individual product pages.
 */
export function getAcademyClasses(academy: Academy): AcademyClassCollectionItem[] {
  const slug = ACADEMY_TO_SLUG[academy]
  const shortName = SHORT_NAMES[academy]
  const academyName = academyNames[academy]

  return [...getAcademyClassYears(academy)]
    .sort((a, b) => Number(a) - Number(b))
    .map((year) => {
      const label = classYearLabel(year)
      const isOrderable = isOrderableClass(academy, year)
      const isAvailable = isClassAvailable(academy, year) || isOrderable
      const isFeaturedPreview = academy === "USNA" && year === "2027"
      const useViewLabel = isAvailable
      const imageQuery = encodeURIComponent(
        `custom engraved GLOCK 19X V pistol ${shortName} ${label} commemorative with presentation case`,
      )
      // USNA's Class of 2027 is the featured exception — its class-library
      // card uses the real product photo instead of the generic placeholder
      // every other academy/year still uses.
      const isUsma2027 = academy === "USMA" && year === "2027"
      const isUsafa2027 = academy === "USAFA" && year === "2027"
      const image = isFeaturedPreview
        ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Case%20smaller-QrdGdFpMMZSUQEvISqByv322NB5tTM.jpg"
        : isUsma2027
          ? "/images/usma-2027-full-gun.svg"
          : isUsafa2027
            ? "/images/usafa-2027-full-gun.svg"
            : `/custom-glock-pistol-.jpg?height=900&width=1200&query=${imageQuery}`

      return {
        academy,
        classYear: year,
        title: `${shortName} ${label}`,
        description: isFeaturedPreview
          ? "A fully customized GLOCK 19X V featuring Class of 2027 artwork, Naval heritage, Battleship Gray and Admiral Bronze finishes, and a custom two-level presentation case built specifically for the class."
          : isAvailable
            ? `The current commemorative edition for the ${academyName}, designed in collaboration with members of the ${label}.`
            : `A future commemorative edition for the ${academyName} ${label}, released once class-specific artwork is finalized.`,
        image,
        imageAlt: isFeaturedPreview
          ? "Commemorative USNA Class Pistol displayed in an open case with a Naval Academy plaque"
          : isUsma2027
            ? "USMA Class of 2027 commemorative GLOCK 19X V with engraved slide"
            : isUsafa2027
              ? "USAFA Class of 2027 commemorative GLOCK 19X V with engraved slide"
              : `${shortName} ${label} commemorative GLOCK 19X V`,
        href: `/${slug}/${year}`,
        status: isAvailable ? "available" : "coming-soon",
        statusLabel: isAvailable ? "AVAILABLE NOW" : getComingSoonLabel(academy, year),
        ctaLabel: useViewLabel ? `View ${label}` : `Preview ${label}`,
      } satisfies AcademyClassCollectionItem
    })
}
