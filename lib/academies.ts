import type { Academy } from "@/types"

// Map URL slugs to Academy keys
export const ACADEMY_SLUGS: Record<string, Academy> = {
  usna: "USNA",
  usma: "USMA",
  usafa: "USAFA",
  uscga: "USCGA",
  usmma: "USMMA",
}

// Map Academy keys to URL slugs
export const ACADEMY_TO_SLUG: Record<Academy, string> = {
  USNA: "usna",
  USMA: "usma",
  USAFA: "usafa",
  USCGA: "uscga",
  USMMA: "usmma",
}

// Display order for every academy across the site (nav, homepage, cross-links).
export const ALL_ACADEMIES: Academy[] = ["USNA", "USMA", "USAFA", "USCGA", "USMMA"]

// Valid class year segments used in routes (union across all academies)
export const CLASS_YEARS = ["2027", "2028", "2029", "2030"]

// Class years offered per academy. The Coast Guard and Merchant Marine
// academies begin with the Class of 2028.
export const ACADEMY_CLASS_YEARS: Record<Academy, string[]> = {
  USNA: CLASS_YEARS,
  USMA: CLASS_YEARS,
  USAFA: CLASS_YEARS,
  USCGA: ["2028", "2029", "2030"],
  USMMA: ["2028", "2029", "2030"],
}

export function getAcademyClassYears(academy: Academy) {
  return ACADEMY_CLASS_YEARS[academy]
}

export function isAcademyClassYear(academy: Academy, year: string) {
  return ACADEMY_CLASS_YEARS[academy].includes(year)
}

/** First (earliest) class year offered for an academy — used for homepage tags. */
export function getFeaturedClassYear(academy: Academy) {
  const years = ACADEMY_CLASS_YEARS[academy]
  return years.includes(CURRENT_AVAILABLE_YEAR) ? CURRENT_AVAILABLE_YEAR : years[0]
}

export function classYearLabel(year: string) {
  return `Class of ${year}`
}

// Permanent, evergreen academy collection pages — the parent page for every
// class-year product page under that academy. These URLs are intended to
// remain stable indefinitely; class-year routes (ACADEMY_TO_SLUG + year)
// nest beneath them but keep their own permanent URLs unchanged.
export const ACADEMY_COLLECTION_SLUGS: Record<Academy, string> = {
  USNA: "naval-academy-graduation-gifts",
  USMA: "west-point-graduation-gifts",
  USAFA: "air-force-academy-graduation-gifts",
  USCGA: "coast-guard-academy-graduation-gifts",
  USMMA: "merchant-marine-academy-graduation-gifts",
}

// Map collection-page URL slugs back to Academy keys.
export const ACADEMY_COLLECTION_SLUG_TO_ACADEMY: Record<string, Academy> = Object.fromEntries(
  Object.entries(ACADEMY_COLLECTION_SLUGS).map(([academy, slug]) => [slug, academy as Academy]),
) as Record<string, Academy>

export function academyCollectionHref(academy: Academy) {
  return `/${ACADEMY_COLLECTION_SLUGS[academy]}`
}

// The single class currently orderable across the entire site, used as the
// reference year for pages (e.g. the homepage academy cards) that show a
// coming-soon label without a specific class year in context. No class is
// orderable today — see isClassAvailable below. Update these two constants
// and isClassAvailable together when a class actually becomes available;
// every page that calls isClassAvailable / getComingSoonLabel will follow
// automatically.
export const CURRENT_AVAILABLE_ACADEMY: Academy = "USNA"
export const CURRENT_AVAILABLE_YEAR = "2027"

/**
 * Whether a given academy + class year combination is actually orderable
 * today. Every academy/year pairing — including USNA's Class of 2027 — is
 * currently "coming soon" and should be grayed out and tagged consistently
 * wherever its preview image appears (homepage, collection pages, product
 * pages).
 */
export function isClassAvailable(_academy: Academy, _year: string) {
  return false
}

/**
 * Whether a preview image (homepage academy tile, class library card, hero
 * banner, etc.) should render with the grayscale "not yet available"
 * treatment. This is independent from isClassAvailable / the status tag
 * text: USNA's Class of 2027 is still labeled "COMING SOON," but its
 * preview imagery on the homepage and the USNA class library is shown in
 * full color as a featured exception. Every other academy/year pairing
 * follows isClassAvailable as before.
 */
export function isPreviewImageGrayedOut(academy: Academy, year: string) {
  if (isOrderableClass(academy, year)) return false
  return !isClassAvailable(academy, year)
}

/**
 * Whether a class has a live, orderable product page (Order Now button,
 * price, "AVAILABLE NOW" tag). The Class of 2027 is orderable for every
 * academy; later classes remain coming-soon.
 */
export function isOrderableClass(academy: Academy, year: string) {
  const normalized = year.replace(/\D/g, "")
  return normalized === "2027" && isAcademyClassYear(academy, normalized)
}

/**
 * Release month for a given academy/year's "coming soon" tag. USNA classes
 * always release in August. USMA/USAFA's Class of 2027 releases in December,
 * but Classes of 2028, 2029, and 2030 release in August.
 */
function getComingSoonMonth(academy: Academy, yearNum: number) {
  if (academy === "USNA" || academy === "USCGA" || academy === "USMMA") return "AUGUST"
  return yearNum === 2027 ? "DECEMBER" : "AUGUST"
}

/**
 * Single source of truth for the not-yet-available pistol preview image tag
 * (homepage cards, collection page heroes, class library cards, and
 * individual product pages). Keeping this in one place ensures the
 * date/format never drifts between pages.
 *
 * Class of 2027 (every academy) still reads "COMING SOON - <MONTH> '<YY>".
 * Classes of 2028 and beyond read "RELEASE DATE - <MONTH> '<YY>" using the
 * same month/year already computed for that academy/year pairing.
 */
export function getComingSoonLabel(academy: Academy, year: string) {
  const yearNum = Number.parseInt(year.replace(/\D/g, ""), 10)
  // Every academy's Class of 2027 is the current commemorative edition and
  // its gold status box reads "AVAILABLE NOW" everywhere its preview appears
  // (homepage cards, collection cards, and the product/collection hero).
  if (isOrderableClass(academy, year)) return "AVAILABLE NOW"
  const labelYear = String((yearNum - 1) % 100).padStart(2, "0")
  const prefix = yearNum >= 2028 ? "RELEASE DATE" : "COMING SOON"
  return `${prefix} - ${getComingSoonMonth(academy, yearNum)} '${labelYear}`
}
