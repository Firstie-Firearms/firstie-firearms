import Link from "next/link"
import { Target, Crosshair, Shield, Gauge, Flame, Briefcase } from "lucide-react"
import { Card } from "@/components/ui/card"
import { ReleaseNotificationRibbonButton } from "@/components/release-notification-button"
import { CommerceOrderButton, StickyOrderButton } from "@/components/sticky-order-button"
import { VariantSelector } from "@/components/variant-selector"
import { ProductPhotoCarousel, type ProductPhoto } from "@/components/product-photo-carousel"
import { ExpandableImage } from "@/components/expandable-image"
import { SiteBreadcrumb, type SiteBreadcrumbItem } from "@/components/site-breadcrumb"
import {
  academyCollectionHref,
  getComingSoonLabel,
  isClassAvailable,
  isOrderableClass,
  isPreviewImageGrayedOut,
} from "@/lib/academies"
import { commerceProductKey, isCommerceProductConfigured } from "@/lib/commerce-products"
import type { Academy } from "@/types"
import { AcademyDisclaimer } from "@/components/academy-disclaimer"

interface AcademyShowcaseProps {
  academy: Academy
  classYear?: string
  h1?: string
  pageTitle?: string
  breadcrumbItems?: SiteBreadcrumbItem[]
}

const academyConfig = {
  USNA: {
    name: "United States Naval Academy",
    shortName: "USNA",
    color: "#002147",
    gold: "#b99a6a",
    crest: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/United_States_Naval_Academy-tTSarHxYETtrZURkwZlzNjkYOUg86d.png",
  },
  USMA: {
    name: "United States Military Academy",
    shortName: "USMA",
    color: "#4a5859",
    gold: "#b99a6a",
    crest: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/U.S._Military_Academy_Coat_of_Arms.svg-kA3Q6qWA5YuVIxst6ZbFnSyGHsRRZZ.png",
  },
  USAFA: {
    name: "United States Air Force Academy",
    shortName: "USAFA",
    color: "#003087",
    gold: "#b99a6a",
    crest: "/usafa-shield.svg",
  },
  USCGA: {
    name: "United States Coast Guard Academy",
    shortName: "USCGA",
    color: "#003366",
    gold: "#b99a6a",
    crest: "",
  },
  USMMA: {
    name: "United States Merchant Marine Academy",
    shortName: "USMMA",
    color: "#002B5C",
    gold: "#b99a6a",
    crest: "",
  },
}

const weaponFeatures = [
  {
    icon: Target,
    title: "Marksman Barrel",
    subtitle: "Enhanced Polygonal Rifling",
  },
  {
    icon: Crosshair,
    title: "Night Sights",
    subtitle: "Tritium Inserts",
  },
  {
    icon: Shield,
    title: "Aggressive Frame",
    subtitle: "Ambidextrous Controls",
  },
  {
    icon: Gauge,
    title: "Deep Laser",
    subtitle: "Multi-Layer Engraving",
  },
  {
    icon: Flame,
    title: "Cerakote",
    subtitle: "Custom Paint Finishes",
  },
  {
    icon: Briefcase,
    title: "Custom Case",
    subtitle: "Two Levels",
  },
]

/**
 * Product photo array for the carousel. This is the ONLY place photos need
 * to be added, removed, or reordered — the carousel component itself is
 * fully dynamic and works with any number of images.
 *
 * To add a photo: append a new object to the `views` array below.
 * To remove a photo: delete its entry from the `views` array.
 * To reorder photos: change the order of entries in the `views` array —
 * the carousel and full-screen viewer always follow this array's order.
 *
 * Replace the placeholder `/custom-glock-pistol-.jpg?...` query-based src
 * with real photography URLs when available. `thumbnailSrc` can point to a
 * smaller/optimized version for the carousel strip; `src` is used for the
 * full-screen viewer and should be the highest-resolution version.
 */
// Real photography for the USNA Class of 2027 pistol — the only build that
// currently has actual product photos. Every other academy/year still falls
// back to the AI-generated placeholder query below until real photos exist.
const USNA_2027_PHOTO_ORDER = [36, 5, 34, 2, 9, 30, 35, 31, 37, 3, 23, 7, 8, 10, 38, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 4, 24, 25, 26, 27, 28, 29, 32, 33, 6, 1] as const
const USNA_2027_HERO_VIDEO_SRC =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Final%20Video-9qTfN1nqNy8bfKxmERpMf28uYld2Cw.mp4"
// H.264/AAC in a QuickTime container — served as video/mp4 so Chrome and Firefox play it.
const USMA_2027_HERO_VIDEO_SRC =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/copy_D28FC9F6-0D58-47BC-9B96-1FD4994D14E2%20%281%29-STG9OiDjY3Jcl92AyBGj7lvm9CtKbT.mov"
const USAFA_2027_HERO_VIDEO_SRC =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/copy_D411C968-711D-483A-9077-8E72E4207EB7%20%281%29-QhroychTcwJwmX4Ax2HcBKqxqpIfqZ.mov"

const USNA_2027_PHOTOS_BY_NUMBER: ProductPhoto[] = [
  { src: "/usna-2027/photo-01.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 engraved slide detail in vehicle interior" },
  { src: "/usna-2027/photo-02.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 engraved slide and bronze barrel detail" },
  { src: "/usna-2027/photo-03.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 engraved slide against rusted metal background" },
  { src: "/usna-2027/photo-04.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 resting on vehicle equipment" },
  { src: "/usna-2027/photo-05.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 \u201cDon't Give Up the Ship\u201d slide engraving detail" },
  { src: "/usna-2027/photo-06.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 hanging on rusted teal door latch" },
  { src: "/usna-2027/photo-07.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 against a weathered \u201cSuper Heavy\u201d warning sign" },
  { src: "/usna-2027/photo-08.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 resting on vehicle seat" },
  { src: "/usna-2027/photo-09.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 presentation case open in vehicle, \u201cUnited States Naval Academy\u201d" },
  { src: "/usna-2027/photo-10.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 leaning against vehicle interior, \u201cDon't Give Up the Ship\u201d engraving" },
  { src: "/usna-2027/photo-11.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 resting on Marine Corps officer's cover" },
  { src: "/usna-2027/photo-12.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 close-up slide engraving detail" },
  { src: "/usna-2027/photo-13.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 resting on vehicle wheel hub" },
  { src: "/usna-2027/photo-14.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 close-up slide engraving detail against weathered background" },
  { src: "/usna-2027/photo-15.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 beside officer's cover, sunlit vehicle interior" },
  { src: "/usna-2027/photo-16.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 right side profile on weathered surface" },
  { src: "/usna-2027/photo-17.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 hanging on rusted latch, outdoor daylight" },
  { src: "/usna-2027/photo-18.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 beside Marine Corps officer's cover, backlit vehicle interior" },
  { src: "/usna-2027/photo-19.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 macro detail, \u201cClass of 2027\u201d and \u201cDon't Give Up the Ship\u201d engraving" },
  { src: "/usna-2027/photo-20.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 macro slide engraving detail" },
  { src: "/usna-2027/photo-21.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 vertical slide engraving detail, \u201cClass of 2027\u201d banner and cross" },
  { src: "/usna-2027/photo-22.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 resting against vehicle door, \u201cDon't Give Up the Ship\u201d engraving" },
  { src: "/usna-2027/photo-23.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 presentation case open, \u201cClass of 2027, United States Naval Academy\u201d" },
  { src: "/usna-2027/photo-24.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 muzzle end engraving detail" },
  { src: "/usna-2027/photo-25.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 macro slide engraving detail with cross motif" },
  { src: "/usna-2027/photo-26.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 macro slide engraving detail, front sight" },
  { src: "/usna-2027/photo-27.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 leaning against vehicle equipment" },
  { src: "/usna-2027/photo-28.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 slide engraving detail, \u201cDe Profundis Ad Caelos Vincimus\u201d motto" },
  { src: "/usna-2027/photo-29.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 beside officer's dress cover and ceremonial sword" },
  { src: "/usna-2027/photo-30.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 presentation case open, \u201cClass of 2027, United States Naval Academy\u201d, angled view" },
  { src: "/usna-2027/photo-31.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 leaning against weathered blue and yellow surface" },
  { src: "/usna-2027/photo-32.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 \u201cDon't Give Up the Ship\u201d and \u201cDe Profundis Ad Caelos Vincinus\u201d slide engraving detail" },
  { src: "/usna-2027/photo-33.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 \u201cDon't Give Up the Ship\u201d slide engraving close-up" },
  { src: "/usna-2027/photo-34.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 full presentation case layout with \u201cDon't Give Up the Ship\u201d lid panel, magazines, and \u201cClass of 2027, United States Naval Academy\u201d pistol tray" },
  { src: "/usna-2027/photo-35.jpg", alt: "USNA Class of 2027 presentation case \u2014 \u201cDon't Give Up the Ship\u201d lid panel with the engraved \u201cMission of USNA\u201d foam insert lifted above the magazines" },
  { src: "/usna-2027/photo-36.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 angled view of the open presentation case with the \u201cClass of 2027, United States Naval Academy\u201d pistol tray lifted beneath the \u201cDon't Give Up the Ship\u201d lid panel" },
  { src: "/usna-2027/photo-37.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 engraved USNA slide resting on the closed black presentation case with the Firstie Firearms badge" },
  { src: "/usna-2027/photo-38.jpg", alt: "USNA Class of 2027 GLOCK 19X V \u2014 top-down view of the engraved slide showing the trident, \u201cClass of 2027\u201d banner, and \u201cDon't Give Up the Ship\u201d side inscription above the open presentation case" },
]

const USNA_2027_PHOTOS = USNA_2027_PHOTO_ORDER.map((number) => USNA_2027_PHOTOS_BY_NUMBER[number - 1])

  const USMA_2027_CASE_PHOTO_ALTS = [
  "USMA Class of 2027 pistol resting in the open presentation case with the West Point Alma Mater insert",
  "Close-up of the engraved slide reading Earned Not Given with an eagle and crossed rifles above a Class of 2027 plaque",
  "Top-down view of the engraved slide showing the Class of 2027 banner and sword above the presentation case",
  "Open presentation case with Earned Not Given lid plaque and the pistol set in the United States Military Academy insert",
  "Closed black presentation case with the gold Firstie Firearms logo badge",
  "Open case with the pistol, gold magazines, and ARMY accessory tray beneath the Earned Not Given plaque",
  "Angled view of the open case with the pistol, gold magazines, and ARMY accessory tray",
  "Open case lower tray with two gold magazines and the ARMY accessory compartment",
  ]
  
  const USMA_2027_PHOTOS: ProductPhoto[] = Array.from({ length: 8 }, (_, index) => [
  {
  src: `/images/usma-2027-gallery-${index + 1}.svg`,
  alt: `USMA Class of 2027 custom GLOCK 19X V \u2014 photo ${index * 2 + 1} of 16`,
  },
  {
  src: `/images/usma-2027-case-${index + 1}.jpg`,
  alt: USMA_2027_CASE_PHOTO_ALTS[index],
  },
  ]).flat()

const USAFA_2027_CASE_PHOTO_ALTS = [
  "USAFA Class of 2027 pistol set in the presentation case insert engraved Class of 2027, United States Air Force Academy",
  "Open presentation case with the Third Verse plaque, the engraved pistol, and gold magazines beneath the Give 'Er the Gun lid plaque",
  "Open presentation case with the Give 'Er the Gun lid plaque and the pistol set in the Air Force Academy insert",
  "Close-up of the rear slide engraving reading Class of 2027 with the gold barrel hood",
  "Open case lower tray with the engraved pistol, two gold magazines, and the Air Force wings and propeller compartment",
  "Close-up of the engraved slide front with shark-tooth nose art and the gold barrel bushing",
  "Close-up of the engraved slide and gold barrel above the Class of 2027 case insert",
]

const USAFA_2027_GALLERY_PHOTOS: ProductPhoto[] = Array.from({ length: 10 }, (_, index) => ({
  src: `/images/usafa-2027-gallery-${index + 1}.svg`,
  alt: `USAFA Class of 2027 custom GLOCK 19X V \u2014 product photo ${index + 1}`,
}))

const USAFA_2027_PHOTOS: ProductPhoto[] = USAFA_2027_GALLERY_PHOTOS.flatMap((photo, index) =>
  index < USAFA_2027_CASE_PHOTO_ALTS.length
    ? [photo, { src: `/images/usafa-2027-case-${index + 1}.jpg`, alt: USAFA_2027_CASE_PHOTO_ALTS[index] }]
    : [photo],
)

/**
 * Images embedded in the USNA Class of 2027 description copy, in the order
 * they appear on the page: the two full-pistol profiles, then the five slide
 * engraving details. They share one array so the full-screen viewer can page
 * through all seven, letting a visitor open any one and browse the rest.
 */
const USNA_2027_DESCRIPTION_IMAGES: ProductPhoto[] = [
  {
    src: "/usna-2027/full-pistol-left.jpg",
    alt: "USNA Class of 2027 custom GLOCK 19X V, left-facing view with muzzle pointing left",
  },
  {
    src: "/usna-2027/full-pistol-right.jpg",
    alt: "USNA Class of 2027 custom GLOCK 19X V, right-facing view with muzzle pointing right",
  },
  {
    src: "/usna-2027/class-side-engraving.jpg",
    alt: "Left side of the USNA Class of 2027 GLOCK 19X V slide, deeply engraved with Atlas, the class motto 'De Profundis Ad Caelos Vincimus' on a ribbon, an age-of-sail warship, Zeus and Poseidon, and the USNA inscription",
    caption: "Honoring the Class of 2027",
  },
  {
    src: "/usna-2027/future-fleet-slide.jpg",
    alt: "Engraved USNA Class of 2027 slide artwork honoring the Navy's future fleet",
    caption: "The Future Fleet",
  },
  {
  src: "/usna-2027/academy-tribute-slide-top.png",
  alt: "Top view of the engraved USNA Class of 2027 slide showing the trident, \u201cClass of 2027\u201d banner, dove, and fist with compass star honoring the Naval Academy",
    caption: "A Tribute to the Academy",
  },
  {
    src: "/usna-2027/link-in-chain-slide.jpg",
    alt: "Engraved USNA Class of 2027 slide artwork representing the link between generations",
    caption: "The Link in the Chain",
  },
  {
    src: "/usna-2027/custom-finishes-slide.jpg",
    alt: "Engraved USNA Class of 2027 slide artwork featuring the Don't Give Up the Ship motto",
    caption: "Custom Finishes and Upgrades",
  },
  {
    src: "/images/presentation-case-1.svg",
    alt: "USNA Class of 2027 presentation case open, with the \u201cDon\u2019t Give Up the Ship\u201d plaque in the lid and the engraved GLOCK 19X V resting on the blue Class of 2027 tray",
    caption: "A Presentation Worthy of the Occasion",
  },
  {
    src: "/images/presentation-case-2.svg",
    alt: "USNA Class of 2027 presentation case with the pistol tray removed, revealing the lower compartment with magazines and a fixed Navy anchor",
    caption: "A Presentation Worthy of the Occasion",
  },
  {
    src: "/images/usna-2027-gift-1.svg",
    alt: "USNA Class of 2027 custom GLOCK and presentation case",
    caption: "A Gift That Lasts a Lifetime",
  },
  {
    src: "/images/usma-2027-gift-2.svg",
    alt: "Class of 2027 custom GLOCK and presentation case detail",
    caption: "A Gift That Lasts a Lifetime",
  },
]

const USMA_2027_DESCRIPTION_IMAGES: ProductPhoto[] = [
  {
    src: "/images/usma-2027-detail-left.svg",
    alt: "USMA Class of 2027 custom GLOCK, left-facing view",
  },
  {
    src: "/images/usma-2027-detail-right.svg",
    alt: "USMA Class of 2027 custom GLOCK, right-facing view",
  },
  {
    src: "/images/usma-2027-narrative-class.svg",
    alt: "Class side of the USMA Class of 2027 slide engraved with President George Washington, the tar bucket shako, the class motto, an eagle holding crossed M14 rifles, and USMA",
    caption: "Honoring the Class of 2027",
  },
  {
    src: "/images/usma-2027-narrative-service.svg",
    alt: "Service side of the USMA Class of 2027 slide engraved with an M1 Abrams tank, a prone infantryman, an M777 howitzer, an AH-64 Apache helicopter, and ARMY",
    caption: "The Future Force",
  },
  {
    src: "/images/usma-2027-narrative-academy.svg",
    alt: "Top of the USMA Class of 2027 slide engraved with a cadet sword, the helmet and sword of Athena, a Class of 2027 banner, and MDCCCII",
    caption: "A Tribute to the Academy",
  },
  {
    src: "/images/usma-2027-narrative-corner-1.svg",
    alt: "Side rail of the USMA Class of 2027 slide engraved with oak leaves, acorns, and the Academy motto Duty, Honor, Country",
    caption: "The Academy Motto",
  },
  {
    src: "/images/usma-2027-narrative-corner-2.svg",
    alt: "Side rail of the USMA Class of 2027 slide engraved with olive leaves, olives, and the legacy pairing 77 / 27",
    caption: "The Legacy Class",
  },
  {
    src: "/images/usma-2027-presentation-1.svg",
    alt: "USMA Class of 2027 presentation case with the engraved GLOCK",
    caption: "A Presentation Worthy of the Occasion",
  },
  {
    src: "/images/usma-2027-presentation-2.png",
    alt: "USMA Class of 2027 presentation case open, with the Earned Not Given plaque in the lid, the engraved GLOCK, gold magazines, and an ARMY compartment",
    caption: "A Presentation Worthy of the Occasion",
  },
  {
    src: "/images/usma-2027-gift-1.svg",
    alt: "USMA Class of 2027 custom GLOCK and presentation case",
    caption: "A Gift That Lasts a Lifetime",
  },
  {
    src: "/images/usma-2027-gift-2.svg",
    alt: "USMA Class of 2027 custom GLOCK and presentation case detail",
    caption: "A Gift That Lasts a Lifetime",
  },
]

const USAFA_2027_DESCRIPTION_IMAGES: ProductPhoto[] = [
  {
    src: "/images/usafa-2027-detail-left.svg",
    alt: "USAFA Class of 2027 custom GLOCK, left-facing view",
  },
  {
    src: "/images/usafa-2027-detail-right.svg",
    alt: "USAFA Class of 2027 custom GLOCK, right-facing view",
  },
  {
    src: "/images/usafa-2027-narrative-class.svg",
    alt: "Class side of the USAFA Class of 2027 slide engraved with a shark mouth, the class motto Omnia Meruntur Nihil Datur, a P-40 Warhawk, the Chapel and Rampart Range, and SCOURGE",
    caption: "Honoring the Class of 2027",
  },
  {
    src: "/images/usafa-2027-narrative-service.svg",
    alt: "Service side of the USAFA Class of 2027 slide engraved with USAFA, a Minuteman ICBM, a satellite, an F-22 Raptor, and a KC-135 refueling",
    caption: "The Future Force",
  },
  {
    src: "/images/usafa-2027-narrative-academy.svg",
    alt: "Top of the USAFA Class of 2027 slide engraved with a cadet saber, lightning bolts, the Prop and Wings, Polaris, and a Class of 2027 banner",
    caption: "A Tribute to the Academy",
  },
  {
    src: "/images/usafa-2027-narrative-side-1.svg",
    alt: "Side rail of the USAFA Class of 2027 slide engraved with cloud insignia and Fast. Neat. Average.",
    caption: "Fast. Neat. Average.",
  },
  {
    src: "/images/usafa-2027-narrative-side-2.svg",
    alt: "Side rail of the USAFA Class of 2027 slide engraved with cloud insignia and the legacy pairing 27 / 77",
    caption: "The Legacy Class",
  },
  {
    src: "/images/usafa-2027-presentation-1.svg",
    alt: "USAFA Class of 2027 presentation case with the engraved GLOCK",
    caption: "A Presentation Worthy of the Occasion",
  },
  {
    src: "/images/usafa-2027-presentation-2.png",
    alt: "USAFA Class of 2027 presentation case open, with the Give 'Er the Gun plaque in the lid, the engraved GLOCK, blue magazines, and a Prop and Wings compartment",
    caption: "A Presentation Worthy of the Occasion",
  },
  {
    src: "/images/usafa-2027-gift-1.svg",
    alt: "USAFA Class of 2027 custom GLOCK and presentation case",
    caption: "A Gift That Lasts a Lifetime",
  },
  {
    src: "/images/usma-2027-gift-2.svg",
    alt: "Closed Firstie Firearms presentation case with the gold FF logo",
    caption: "A Gift That Lasts a Lifetime",
  },
]

function getProductPhotos(academy: Academy, classYear: string): ProductPhoto[] {
  if (academy === "USNA" && classYear === "Class of 2027") {
    return USNA_2027_PHOTOS
  }

  if (academy === "USMA" && classYear === "Class of 2027") {
  return USMA_2027_PHOTOS
  }

  if (academy === "USAFA" && classYear === "Class of 2027") {
    return USAFA_2027_PHOTOS
  }

  const shortName = academyConfig[academy].shortName
  const views = [
    "complete left side profile",
    "complete right side profile",
    "slide top engraving detail",
    "left grip panel engraving detail",
    "right grip panel engraving detail",
    "front sight and barrel detail",
    "rear tritium night sight detail",
    "trigger and DAT trigger shoe detail",
    "magwell and controls detail",
    "Cerakote finish close-up",
    "muzzle and rifling detail",
    "presentation case closed, exterior",
    "presentation case open with pistol and magazines",
    "class crest engraving detail",
    "full set with case, magazines, and documentation",
  ]

  return views.map((view) => {
    const query = encodeURIComponent(
      `custom engraved GLOCK 19X V pistol ${shortName} ${classYear} commemorative, ${view}`,
    )
    return {
      src: `/custom-glock-pistol-.jpg?height=1400&width=2000&query=${query}`,
      thumbnailSrc: `/custom-glock-pistol-.jpg?height=500&width=700&query=${query}`,
      alt: `${shortName} ${classYear} commemorative GLOCK 19X V \u2014 ${view}`,
    }
  })
}

function ClassDesignCopy({ classYear, pageTitle, gold }: { classYear: string; pageTitle?: string; gold: string }) {
  const buildingDesignBoard = !pageTitle && classYear === "Class of 2028"

  return (
    <div className="flex flex-col gap-3 px-4 text-center">
      <p className="text-sm font-bold leading-relaxed" style={{ color: gold }}>
        {pageTitle
          ? "Designed in Collaboration with Members of Reunion Classes"
          : classYear === "Class of 2027"
            ? `Designed in Collaboration with Members of the ${classYear}`
            : `To be Designed in Collaboration with Members of the ${classYear}`}
      </p>
      {buildingDesignBoard && (
        <p className="text-sm leading-relaxed text-foreground">
          Building the Design Board now. Contact us if you are interested in contributing.
        </p>
      )}
    </div>
  )
}

export function AcademyShowcase({ academy, classYear = "Class of 2027", h1, pageTitle, breadcrumbItems }: AcademyShowcaseProps) {
  const config = academyConfig[academy]
  const productPhotos = getProductPhotos(academy, classYear)
  // Reunions pages (pageTitle set) represent the Class of 2030 — always
  // "coming soon" today, same as every other not-yet-released class/academy.
  const isOrderable2027 = !pageTitle && isOrderableClass(academy, classYear)
  const available = !pageTitle && (isClassAvailable(academy, classYear) || isOrderable2027)
  const comingSoonLabel = getComingSoonLabel(academy, classYear)
  // Reunions pages (pageTitle set) always follow the standard grayed-out
  // treatment; product pages defer to the shared exception (USNA Class of
  // 2027 stays in full color even though it is still "coming soon").
  const heroImageGrayedOut = pageTitle ? true : isPreviewImageGrayedOut(academy, classYear)
  const productKey = commerceProductKey(academy, classYear)
  const productConfigured = isCommerceProductConfigured(productKey)
  // USNA's Class of 2027 hero uses a real product photo (close-up of the
  // engraved GLOCK slide and grip) instead of the generic placeholder used
  // by every other academy/year. This is the same photo used for the USNA
  // collection-page hero and class-library card.
  const isUsna2027Hero = !pageTitle && academy === "USNA" && classYear === "Class of 2027"
  const isUsma2027Hero = !pageTitle && academy === "USMA" && classYear === "Class of 2027"
  const isUsafa2027Hero = !pageTitle && academy === "USAFA" && classYear === "Class of 2027"
  const heroVideoSrc = isUsna2027Hero
    ? USNA_2027_HERO_VIDEO_SRC
    : isUsma2027Hero
      ? USMA_2027_HERO_VIDEO_SRC
      : isUsafa2027Hero
        ? USAFA_2027_HERO_VIDEO_SRC
        : null
  const heroImageSrc = isUsna2027Hero
    ? "/usna-2027/usna-collection-hero-pistol.jpg"
    : `/custom-glock-pistol-.jpg?height=800&width=1600&query=custom glock pistol ${academy} military academy on tactical background`

  return (
    <div className="min-h-screen pt-20" style={{ "--academy-color": config.color, "--gold-color": config.gold } as any}>
      {breadcrumbItems && (
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
          <SiteBreadcrumb items={breadcrumbItems} />
          <Link
            href={academyCollectionHref(academy)}
            className="text-sm font-semibold hover:opacity-80 transition-opacity whitespace-nowrap"
            style={{ color: config.gold }}
          >
            {`Explore all ${config.shortName} classes`}
          </Link>
        </div>
      )}
      <div className="flex items-stretch">
        {/* Left Sidebar */}
        {/* lg:min-h matches the USNA Class of 2027 page's natural content
            height so every product page's sidebar (and, via items-stretch,
            the hero image beside it) renders at the same fixed height. */}
        <aside className="hidden lg:block w-80 border-r border-border p-6 space-y-6 lg:min-h-[554px]">
          {/* Academy Name */}
          <div className="flex items-center justify-center">
            <span className="text-7xl font-bold tracking-widest text-center" style={{ color: config.gold }}>
              {config.shortName}
            </span>
          </div>

          {/* Class Year Section */}
          <div className="space-y-4 pt-6 border-t border-border">
            <ClassDesignCopy classYear={classYear} pageTitle={pageTitle} gold={config.gold} />

            {/* Class Year or Page Title */}
            <div className="flex items-center justify-center">
              <span
                className={`font-bold tracking-wider text-center ${pageTitle ? "text-5xl" : "text-7xl"}`}
                style={{ color: config.gold }}
              >
                {pageTitle ?? classYear.replace(/\D/g, "")}
              </span>
            </div>

            {isOrderable2027 && (
              <div className="pt-1">
                <h2 className="whitespace-pre-line text-lg font-semibold leading-[1.15]" style={{ color: config.gold }}>
                  {"Commemorative GLOCK\n19X V"}
                </h2>
                <p className="mt-1 text-2xl font-bold" style={{ color: config.gold }}>$2,395.00</p>
                <p className="mt-0.5 text-sm text-muted-foreground">Custom pistol &amp; presentation case</p>
                <VariantSelector productKey={productKey} gold={config.gold} placement="sidebar" className="mt-4" />
                <CommerceOrderButton
                  label="ORDER NOW"
                  gold={config.gold}
                  productKey={productKey}
                  isConfigured={productConfigured}
                  className="mt-4 flex w-full items-center justify-center rounded-sm px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-background shadow-lg transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                />
                <p className="pt-2 text-sm text-muted-foreground leading-relaxed">
                  {"Founded by Academy Graduates, Firstie Firearms creates custom firearms rooted in honor, service, and tradition."}
                </p>
              </div>
            )}
            {!pageTitle && !isOrderable2027 && (
              <div className="pt-1">
                <ReleaseNotificationRibbonButton
                  className="flex w-full items-center justify-center rounded-sm border px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest transition-all hover:opacity-80 active:scale-[0.98]"
                  gold={config.gold}
                >
                  Sign Up for Release Notification
                </ReleaseNotificationRibbonButton>
                <p className="pt-2 text-sm text-muted-foreground leading-relaxed">
                  {"Founded by Academy Graduates, Firstie Firearms creates custom firearms rooted in honor, service, and tradition."}
                </p>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Mobile Info Section - shown only on mobile */}
          <section className="lg:hidden container mx-auto px-4 py-6 space-y-4">
            <div className="flex items-center justify-center h-32">
              <span className="text-6xl font-bold tracking-widest text-center" style={{ color: config.gold }}>
                {config.shortName}
              </span>
            </div>
            <ClassDesignCopy classYear={classYear} pageTitle={pageTitle} gold={config.gold} />
            
            {/* Class Year or Page Title */}
            <div className="flex items-center justify-center">
              <span
                className={`font-bold tracking-wider text-center ${pageTitle ? "text-4xl" : "text-6xl"}`}
                style={{ color: config.gold }}
              >
                {pageTitle ?? classYear.replace(/\D/g, "")}
              </span>
            </div>
            {isOrderable2027 && (
              <div className="pt-1 text-center">
                <h2 className="whitespace-pre-line text-lg font-semibold leading-[1.15]" style={{ color: config.gold }}>
                  {"Commemorative GLOCK\n19X V"}
                </h2>
                <p className="mt-1 text-2xl font-bold" style={{ color: config.gold }}>$2,395.00</p>
                <p className="mt-0.5 text-sm text-muted-foreground">Custom pistol &amp; presentation case</p>
                <VariantSelector productKey={productKey} gold={config.gold} placement="mobile" className="mx-auto mt-4 max-w-xs text-left" />
                <CommerceOrderButton
                  label="ORDER NOW"
                  gold={config.gold}
                  productKey={productKey}
                  isConfigured={productConfigured}
                  className="mx-auto mt-4 flex w-full max-w-xs items-center justify-center rounded-sm px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-background shadow-lg transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                />
                <p className="pt-2 text-left text-sm text-muted-foreground leading-relaxed">
                  {"Founded by Academy Graduates, Firstie Firearms creates custom firearms rooted in honor, service, and tradition."}
                </p>
              </div>
            )}
            {!pageTitle && !isOrderable2027 && (
              <div className="pt-1">
                <ReleaseNotificationRibbonButton
                  className="mx-auto flex w-full max-w-xs items-center justify-center rounded-sm border px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest transition-all hover:opacity-80 active:scale-[0.98]"
                  gold={config.gold}
                >
                  Sign Up for Release Notification
                </ReleaseNotificationRibbonButton>
              </div>
            )}
          </section>

          {/* Hero Section */}
          <section className="relative h-[32vh] md:h-[62vh] lg:h-full overflow-hidden bg-background">
            {h1 && <h1 className="sr-only">{h1}</h1>}
            {heroVideoSrc ? (
              <video
                key={heroVideoSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={heroImageSrc}
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center"
              >
                <source src={heroVideoSrc} type="video/mp4" />
              </video>
            ) : (
              <img
                src={heroImageSrc || "/placeholder.svg"}
                alt={`${config.shortName} commemorative GLOCK pistol for graduation`}
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                style={heroImageGrayedOut ? { filter: "grayscale(100%) brightness(0.6)" } : undefined}
              />
            )}
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 items-start">
              <div
                className="inline-block px-3 py-1 text-xs font-mono border rounded bg-background/60 whitespace-nowrap"
                style={{ borderColor: config.gold, color: config.gold }}
              >
                {pageTitle ? "FORGE YOUR CLASS NOW" : available ? "AVAILABLE NOW" : comingSoonLabel}
              </div>
              <div
                className="inline-block px-3 py-1 text-xs font-mono border rounded bg-background/60"
                style={{ borderColor: config.gold, color: config.gold }}
              >
                {pageTitle ? "LIMITED EDITIONS" : "LIMITED EDITION"}
              </div>
            </div>
          </section>

        </main>
      </div>

  {/* Delivery Batch Banner — full viewport width, outside sidebar layout.
  Shown for every academy's Class of 2027; other classes show a plain ribbon. */}
  {classYear === "Class of 2027" ? (
        <div className="w-full border-y border-white/10" style={{ backgroundColor: config.color }}>
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:px-8 sm:py-2.5">
            <p className="w-full text-center font-sans text-sm font-bold sm:w-auto" style={{ color: config.gold }}>
              Graduation and Commissioning Delivery Batch
            </p>
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="text-[10px] font-sans uppercase tracking-wider text-white/50">Batch Deadline</span>
              <span className="font-sans text-xs font-semibold text-white">April 1, 2027</span>
            </div>
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="text-[10px] font-sans uppercase tracking-wider text-white/50">Est. Delivery</span>
              <span className="font-sans text-xs font-semibold text-white">May 1, 2027</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-6 w-full border-y border-white/10" style={{ backgroundColor: config.color }} aria-hidden="true" />
      )}

      {/* Product Photo Carousel */}
      <section className="w-full px-4 py-6 md:py-8">
        <ProductPhotoCarousel images={productPhotos} accentColor={config.gold} />
      </section>

      {/* Reunion narrative — only shown on Reunions pages */}
      {pageTitle && (
        <section className="w-full border-b border-border px-6 py-12 md:py-16">
          <div className="w-full text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight whitespace-nowrap inline-block" style={{ color: config.gold }}>
              {"Commemorate Your Reunion with a Custom Firstie Firearm"}
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {"Every reunion is an opportunity to honor the bonds forged through shared hardship, service, and sacrifice. A custom reunion edition from Firstie Firearms is more than a firearm—it's a lasting tribute to your class and the legacy you've built together."}
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {"Whether you're celebrating a 5th, 10th, 25th, or 50th reunion, we'll work with your class representatives to design a one-of-a-kind commemorative pistol featuring artwork, insignia, class mottos, milestones, or other meaningful elements unique to your class."}
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {"From the initial concept through final production, our team will collaborate closely with you to create a firearm that every classmate will be proud to own and pass down for generations."}
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {"If you're interested in creating a custom reunion edition for your class, we'd love to hear from you. "}
              <Link
                href={`/reunion-inquiry?academy=${academy}`}
                className="font-semibold transition-opacity hover:opacity-75"
                style={{ color: config.gold }}
              >
                {"Contact Firstie Firearms Now"}
              </Link>
              {" to begin the design process and bring your class's vision to life."}
            </p>
          </div>
        </section>
      )}

      {/* Custom Build Features — full width, no sidebar */}
      <section id="features-anchor" className="relative px-4 py-8 md:py-16">
        <div className="mb-8 md:mb-12 max-w-screen-xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: config.gold }}>
            {"Custom Build Features"}
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 max-w-screen-xl mx-auto">
          {weaponFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-3 md:p-4 border-2 hover:border-opacity-100 transition-all duration-300"
                style={{ borderColor: config.gold }}
              >
                <div className="space-y-2 md:space-y-3 text-center">
                  <div className="flex justify-center py-1 md:py-2">
                    <Icon className="w-8 h-8 md:w-10 md:h-10" style={{ color: config.gold }} />
                  </div>
                  <div>
                    <div className="text-xs md:text-sm font-bold" style={{ color: config.gold }}>{feature.title}</div>
                    <div className="text-[10px] md:text-xs text-muted-foreground">{feature.subtitle}</div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Below features: product details sidebar + description/tech data */}
      <div className="flex border-t border-border">

        {/* Product Details Sidebar — same w-80 as left nav, only on lg+ */}
        {!pageTitle && (
          <aside className="hidden lg:block w-80 shrink-0 border-r border-border">
            <div className="p-6 space-y-6">

              {/* Package Contents */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Package Contents</h3>
                <ul className="space-y-1.5">
                  {[
                    `One finished ${config.shortName} ${classYear} commemorative GLOCK 19X V`,
                    "One custom two-level protective presentation case",
                    "Two 17+2-round factory magazines",
                    "One 17-round factory magazine",
                    "State-compliant magazines provided where required by law",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Base Firearm */}
              <div className="space-y-2 pt-4 border-t border-border">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Base Firearm</h3>
                <ul className="space-y-1.5">
                  {[
                    "GLOCK 19X V",
                    "9x19 mm",
                    "Marksman Barrel",
                    "Safe Action System",
                    "Tritium Night Sights",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Custom Components */}
              <div className="space-y-2 pt-4 border-t border-border">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Custom Components</h3>
                <ul className="space-y-1.5">
                  {[
                    "Overwatch Precision DAT trigger shoe",
                    "SLR Rifleworks magwell",
                    "Deep multi-layer laser engraving",
                    "Hand-finishing and polishing",
                    ...(academy === "USNA" && classYear === "Class of 2027"
                      ? ["Custom Cerakote - Battleship Gray", "Custom Cerakote - Admiral Bronze"]
                      : ["Custom Cerakote"]),
                    "Custom two-level presentation case",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Included Magazines */}
              <div className="space-y-2 pt-4 border-t border-border">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Included Magazines</h3>
                <ul className="space-y-1.5">
                  {[
                    "Two 17+2-round factory magazines",
                    "One 17-round factory magazine",
                    "State-compliant magazines provided where required by law",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {isOrderable2027 && (
                /* Purchase Restrictions */
                <div className="space-y-2 pt-4 border-t border-border">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Purchase Restrictions</h3>
                  <p className="text-sm text-muted-foreground">This firearm is not available for sale or shipment to:</p>
                  <ul className="space-y-1.5">
                    {["California", "District of Columbia"].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </aside>
        )}

        {/* Right: description + tech data */}
        <div className="flex-1 min-w-0">

          {/* GLOCK 19X V Section */}
          {academy === "USNA" && classYear === "Class of 2027" ? (
            <section className="container mx-auto px-4 py-8 md:py-16 border-t border-border">
              <div className="max-w-4xl mx-auto mb-6 md:mb-8 flex items-center justify-center">
                <ExpandableImage
                  images={USNA_2027_DESCRIPTION_IMAGES}
                  index={0}
                  accentColor={config.gold}
                  className="w-1/2 min-w-0"
                />
                <ExpandableImage
                  images={USNA_2027_DESCRIPTION_IMAGES}
                  index={1}
                  accentColor={config.gold}
                  className="w-1/2 min-w-0"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 md:mb-4" style={{ color: config.gold }}>
                {"USNA Class of 2027\u2019s Custom GLOCK 19X V"}
              </h2>
              <p className="text-center text-sm md:text-base font-bold mb-8 md:mb-12 text-balance" style={{ color: config.gold }}>
                {"A Legacy Forged in Steel. A Tribute to Service. A Gift Worthy of an Annapolis Graduate."}
              </p>

              <div className="max-w-4xl mx-auto space-y-8">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"The United States Naval Academy Class of 2027\u2019s Custom GLOCK 19X V is more than a firearm\u2014it is a commemorative heirloom created to honor one of life's greatest achievements: earning a commission as an officer in the United States Navy or Marine Corps."}
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"Every pistol begins as a GLOCK 19X V and is transformed through an extensive deep-laser engraving process that captures the history, traditions, and future of the Naval Academy. The slide is precision-engraved, polished to highlight every detail, and protected with a durable Cerakote coating designed to preserve the artwork for generations."}
                </p>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USNA_2027_DESCRIPTION_IMAGES}
                    index={2}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"Honoring the Class of 2027"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The left side of the slide is dedicated to the Class of 2027 and incorporates the elements of the class crest. "}
                    <strong className="font-semibold text-foreground">{"Atlas"}</strong>
                    {" stands at the muzzle, carrying the world on his shoulders while looking toward the future. Flowing behind him is the class motto, "}
                    <strong className="font-semibold text-foreground">{"\u201CDe Profundis Ad Caelos Vincimus\u201D"}</strong>
                    {" (\u201CFrom the Depths to the Skies, We Conquer\u201D), framed within a ribbon. A historic "}
                    <strong className="font-semibold text-foreground">{"age-of-sail warship"}</strong>
                    {" pays tribute to the Navy's rich heritage, while "}
                    <strong className="font-semibold text-foreground">{"Zeus and Poseidon"}</strong>
                    {" symbolize strength, leadership, and mastery of sea and sky. The design concludes with the proud inscription "}
                    <strong className="font-semibold text-foreground">{"USNA"}</strong>
                    {" framing the rear."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USNA_2027_DESCRIPTION_IMAGES}
                    index={3}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"The Future Fleet"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The right side of the slide honors the warfare communities that many members of the Class of 2027 will enter upon graduation. A "}
                    <strong className="font-semibold text-foreground">{"United States Marine"}</strong>
                    {" leads from the front, representing the Corps' warrior ethos. Depicted is "}
  {"Lieutenant Colonel William G. Leftwich, Jr."}
  {", United States Naval Academy Class of 1953, a Navy Cross recipient who was killed in action in Vietnam while personally leading the emergency extraction of one of his reconnaissance teams. Behind him are symbols of the Navy's modern fighting force: an "}
                    <strong className="font-semibold text-foreground">{"Arleigh Burke-class destroyer"}</strong>
                    {" for the Surface Navy, a "}
                    <strong className="font-semibold text-foreground">{"Virginia-class fast attack submarine"}</strong>
                    {" for the Submarine Force, and an "}
                    <strong className="font-semibold text-foreground">{"F-35 Lightning II"}</strong>
                    {" representing Naval Aviation."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USNA_2027_DESCRIPTION_IMAGES}
                    index={4}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Tribute to the Academy"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The top of the slide celebrates the United States Naval Academy and the institution that shaped the Class of 2027 into future naval leaders. A "}
                    <strong className="font-semibold text-foreground">{"trident"}</strong>
                    {" symbolizes sea power, maritime leadership, and the Academy\u2019s enduring mission to prepare officers for service at sea. Incorporated directly from the Class of 2027 crest are the "}
                    <strong className="font-semibold text-foreground">{"dove of peace"}</strong>
                    {" and "}
                    <strong className="font-semibold text-foreground">{"Polaris, the North Star"}</strong>
                    {". The dove represents the commitment to pursue peace through strength, while Polaris has long guided mariners across the world\u2019s oceans, symbolizing steadfast leadership, purpose, and an unwavering moral compass. Together, these elements unite the identity of the Class of 2027 with the Academy that forged it, reflecting the values, character, and sense of duty that will guide its graduates throughout their careers. Completing the design, a banner proudly bearing "}
                    <strong className="font-semibold text-foreground">{"CLASS OF 2027"}</strong>
                    {" commemorates the class\u2019s transition from midshipmen to commissioned officers and marks the beginning of a lifetime of service to the nation."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USNA_2027_DESCRIPTION_IMAGES}
                    index={5}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"The Link in the Chain"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Running between both sides of the slide is an "}
                    <strong className="font-semibold text-foreground">{"engraved chain and anchor"}</strong>
                    {" inspired by the "}
                    {"Fifth Law of the Navy"}
                    {":"}
                  </p>
                  <blockquote className="border-l-2 pl-4 italic text-sm md:text-base text-muted-foreground leading-relaxed font-serif" style={{ borderColor: config.gold }}>
                    {"\u201COn the strength of one link in the cable, dependeth the might of the chain. Who knows when thou mayest be tested? So live that thou bearest the strain.\u201D"}
                  </blockquote>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The chain connects the classes of "}
  <strong className="font-semibold text-foreground">{"1977 and 2027"}</strong>
  {", honoring the Naval Academy tradition of linking generations of graduates and reminding every officer that they are part of something larger than themselves."}
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Along the left edge of the slide is the immortal command "}
                    <strong className="font-semibold text-foreground">{"\u201CDON'T GIVE UP THE SHIP,\u201D"}</strong>
                    {" spoken by "}
                    {"Captain James Lawrence"}
                    {" in 1813 and carried forward through generations of naval officers. Today, those words remain a defining symbol of perseverance and duty, displayed prominently in "}
                    {"Memorial Hall"}
                    {" at the Naval Academy."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USNA_2027_DESCRIPTION_IMAGES}
                    index={6}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"Custom Finishes and Upgrades"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The frame is finished in Battleship Gray accented by Admiral Bronze, creating a distinctive appearance inspired by the Navy's fleet. Performance upgrades include an Overwatch Precision DAT trigger shoe and an SLR Rifleworks GLOCK 19X V magwell, both custom finished to complement the pistol's commemorative design."}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {[7, 8].map((imageIndex) => (
                      <ExpandableImage
                        key={imageIndex}
                        images={USNA_2027_DESCRIPTION_IMAGES}
                        index={imageIndex}
                        accentColor={config.gold}
                        className="rounded-lg"
                      />
                    ))}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Presentation Worthy of the Occasion"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"A commemorative firearm deserves a presentation equal to the achievement it honors. Each USNA Class of 2027 Custom GLOCK 19X V is housed in an exclusive two-level presentation case designed specifically for this class. Framed by Navy anchors, the inside lid features the mission of the United States Naval Academy, while dense, closed-cell black-core foam securely protects the pistol and included magazines. A lower compartment provides dedicated storage for additional magazines and personal keepsakes, centered around a fixed Navy anchor symbolizing a lifetime of service."}
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Built to honor the occasion without sacrificing function, the case is as practical as it is beautiful. Durable enough for transport to and from the range, it protects a battle-ready GLOCK that is meant to be fired, carried, and enjoyed\u2014not simply displayed. It is a presentation worthy of a lasting heirloom and a firearm built for generations of service."}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {[9, 10].map((imageIndex) => (
                      <ExpandableImage
                        key={imageIndex}
                        images={USNA_2027_DESCRIPTION_IMAGES}
                        index={imageIndex}
                        accentColor={config.gold}
                        className="rounded-lg"
                      />
                    ))}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Gift That Lasts a Lifetime"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Whether purchased for a graduating midshipman, proud parent, family member, sponsor, or mentor, the USNA Class of 2027\u2019s Custom GLOCK 19X V stands as a lasting tribute to sacrifice, achievement, and the beginning of a career dedicated to serving the nation."}
                  </p>
                </div>

                <p className="text-center text-base md:text-lg font-bold text-balance" style={{ color: config.gold }}>
                  {"Commemorate the Journey. Honor the Accomplishment. Establish the Legacy."}
                </p>
              </div>
            </section>
          ) : academy === "USAFA" && classYear === "Class of 2027" ? (
            <section className="container mx-auto px-4 py-8 md:py-16 border-t border-border">
              <div className="max-w-4xl mx-auto mb-6 md:mb-8 flex items-center justify-center">
                <ExpandableImage
                  images={USAFA_2027_DESCRIPTION_IMAGES}
                  index={0}
                  accentColor={config.gold}
                  className="w-1/2 min-w-0"
                />
                <ExpandableImage
                  images={USAFA_2027_DESCRIPTION_IMAGES}
                  index={1}
                  accentColor={config.gold}
                  className="w-1/2 min-w-0"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 md:mb-4" style={{ color: config.gold }}>
                {"USAFA Class of 2027\u2019s Custom GLOCK"}
              </h2>
              <p className="text-center text-sm md:text-base font-bold mb-8 md:mb-12 text-balance" style={{ color: config.gold }}>
                {"A Legacy Forged in Steel. A Tribute to Service. A Gift Worthy of an Air Force Academy Graduate."}
              </p>

              <div className="max-w-4xl mx-auto space-y-8">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"The United States Air Force Academy Class of 2027\u2019s Custom GLOCK is more than a firearm\u2014it is a commemorative heirloom created to honor one of life\u2019s greatest achievements: earning a commission as an officer in the United States Air Force or Space Force."}
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"Every pistol begins as a GLOCK and is transformed through an extensive deep-laser engraving process that captures the history, traditions, character, and future of the Air Force Academy and the Class of 2027. The slide is precision-engraved, polished to highlight every detail, and protected with a durable Cerakote coating designed to preserve the artwork for generations."}
                </p>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USAFA_2027_DESCRIPTION_IMAGES}
                    index={2}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"Honoring the Class of 2027"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The class side of the slide is dedicated to the Class of 2027 and incorporates the defining elements of their crest and identity. At the muzzle is the iconic "}
                    <strong className="font-semibold text-foreground">{"shark mouth"}</strong>
                    {"\u2014made famous on the "}
                    <strong className="font-semibold text-foreground">{"P-40 Warhawk"}</strong>
                    {", the aircraft flown by their Class Exemplar, "}
                    <strong className="font-semibold text-foreground">{"Lieutenant Colonel William E. Dyess"}</strong>
                    {". It embodies the tenacity, ferocity, and aggressive posture the class carries into service. Flowing next is the class motto in a ribbon: "}
                    <strong className="font-semibold text-foreground">{"OMNIA MERUNTUR NIHIL DATUR"}</strong>
                    {" (\u201CAll Earned, Nothing Given\u201D). Centered on the slide is the P-40 itself, the aircraft of Lieutenant Colonel William E. Dyess."}
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Behind the aircraft rises art inspired by the "}
                    <strong className="font-semibold text-foreground">{"Chapel"}</strong>
                    {", set against the Colorado mountains with the sun setting over the "}
                    <strong className="font-semibold text-foreground">{"Rampart Range"}</strong>
                    {"\u2014the landscape that shaped these cadets. Completing the design at the aft of the slide is the name "}
                    <strong className="font-semibold text-foreground">{"SCOURGE"}</strong>
                    {"."}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"Scourge \u2014 The Class Exemplar"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Lieutenant Colonel William E. Dyess stands at the heart of this pistol because he stands at the heart of the Class of 2027. As commander of the 21st Pursuit Squadron in the Philippines, Dyess flew his P-40 Warhawk with relentless aggression against overwhelming odds, earning the nickname \u201COne Man Scourge of the Japanese.\u201D When ordered to evacuate before the fall of Bataan, he refused, choosing to remain with his men. He endured the Bataan Death March, survived brutal captivity, and helped lead one of the largest successful POW escapes of the Pacific War. He returned to flying only to die at age 27 while deliberately steering a crippled aircraft away from civilians."}
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Dyess embodies Integrity First, Service Before Self, and Excellence in All We Do. He is placed at the center of the slide as the living standard the Class of 2027 chose to emulate\u2014proof that one determined officer can bear the strain and still inspire generations."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USAFA_2027_DESCRIPTION_IMAGES}
                    index={3}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"The Future Force"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The opposite side of the slide honors the domains and communities into which the Class of 2027 will commission. From the rear forward: "}
                    <strong className="font-semibold text-foreground">{"USAFA"}</strong>
                    {" stacked in matching style; a "}
                    <strong className="font-semibold text-foreground">{"Minuteman intercontinental ballistic missile"}</strong>
                    {" representing the nuclear triad and strategic deterrence; a "}
                    <strong className="font-semibold text-foreground">{"satellite"}</strong>
                    {" symbolizing the space and orbital missions of both the Air Force and Space Force; an "}
                    <strong className="font-semibold text-foreground">{"F-22 Raptor"}</strong>
                    {"; and a "}
                    <strong className="font-semibold text-foreground">{"KC-135"}</strong>
                    {" conducting aerial refueling\u2014depicting the continuous support Air Force Academy graduates provide one another across every mission and every theater."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USAFA_2027_DESCRIPTION_IMAGES}
                    index={4}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Tribute to the Academy"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The top of the slide celebrates the United States Air Force Academy and the institution that forged the Class of 2027. A "}
                    <strong className="font-semibold text-foreground">{"U.S. Air Force Cadet Saber"}</strong>
                    {" runs the length of the slide, framed by "}
                    <strong className="font-semibold text-foreground">{"lightning bolts"}</strong>
                    {". Over the hilt rests the "}
                    <strong className="font-semibold text-foreground">{"Prop and Wings"}</strong>
                    {"\u2014the insignia earned at Recognition that marks a cadet\u2019s full acceptance into the Cadet Wing and ties every graduate to the aviation heritage of the Army Air Service and Army Air Corps. "}
                    <strong className="font-semibold text-foreground">{"Polaris"}</strong>
                    {", the North Star, appears as it does on the class crest, offering constant counsel and moral guidance to cadets and to the officers they will become. A banner bearing "}
                    <strong className="font-semibold text-foreground">{"CLASS OF 2027"}</strong>
                    {" bridges the design and marks the transition from cadet to commissioned officer."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USAFA_2027_DESCRIPTION_IMAGES}
                    index={6}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"The Legacy Class"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Along the side rails appear the distinctive "}
                    <strong className="font-semibold text-foreground">{"cloud insignia"}</strong>
                    {" worn on cadet shoulder boards. One side carries the legacy pairing "}
                    <strong className="font-semibold text-foreground">{"27 / 77"}</strong>
                    {", binding the Class of 2027 to its legacy class of 1977 and affirming the Academy tradition that each class is a link in a continuous chain of service. The opposite rail bears the enduring Academy identifier "}
                    <strong className="font-semibold text-foreground">{"Fast. Neat. Average."}</strong>
                    {"\u2014the first half of the classic response \u201CFriendly. Good. Good.\u201D Born from the old Cadet Food Acceptability Report and carried forward as a quiet recognition signal among graduates, the phrase has been used for decades as a discreet way for Academy graduates to identify one another, including in the most demanding circumstances."}
                  </p>
                  <ExpandableImage
                    images={USAFA_2027_DESCRIPTION_IMAGES}
                    index={5}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"Custom Finishes and Upgrades"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The frame and complementary components receive a distinctive finish package selected to honor Air Force and Space Force heritage while remaining fully functional. Performance upgrades are finished to match the commemorative theme so that the pistol is both a presentation piece and a battle-ready sidearm."}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {[7, 8].map((imageIndex) => (
                      <ExpandableImage
                        key={imageIndex}
                        images={USAFA_2027_DESCRIPTION_IMAGES}
                        index={imageIndex}
                        accentColor={config.gold}
                        className="rounded-lg"
                      />
                    ))}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Presentation Worthy of the Occasion"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Each USAFA Class of 2027 Custom GLOCK is housed in a purpose-built presentation case. The interior features Academy-inspired elements, dense closed-cell foam that securely holds the pistol and magazines, and a lower compartment for additional magazines and personal keepsakes. The case is built to protect a firearm that is meant to be carried, trained with, and passed down\u2014not merely displayed."}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {[9, 10].map((imageIndex) => (
                      <ExpandableImage
                        key={imageIndex}
                        images={USAFA_2027_DESCRIPTION_IMAGES}
                        index={imageIndex}
                        accentColor={config.gold}
                        className="rounded-lg"
                      />
                    ))}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Gift That Lasts a Lifetime"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Whether purchased for a graduating cadet, a proud parent, a family member, a sponsor, or a mentor, the USAFA Class of 2027\u2019s Custom GLOCK stands as a lasting tribute to sacrifice, achievement, and the beginning of a career dedicated to serving the nation in air, space, and cyberspace."}
                  </p>
                </div>

                <p className="text-center text-base md:text-lg font-bold text-balance" style={{ color: config.gold }}>
                  {"Commemorate the Journey. Honor the Accomplishment. Establish the Legacy."}
                </p>
              </div>
            </section>
          ) : academy === "USMA" && classYear === "Class of 2027" ? (
            <section className="container mx-auto px-4 py-8 md:py-16 border-t border-border">
              <div className="max-w-4xl mx-auto mb-6 md:mb-8 flex items-center justify-center">
                <ExpandableImage
                  images={USMA_2027_DESCRIPTION_IMAGES}
                  index={0}
                  accentColor={config.gold}
                  className="w-1/2 min-w-0"
                />
                <ExpandableImage
                  images={USMA_2027_DESCRIPTION_IMAGES}
                  index={1}
                  accentColor={config.gold}
                  className="w-1/2 min-w-0"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 md:mb-4" style={{ color: config.gold }}>
                {"USMA Class of 2027\u2019s Custom GLOCK"}
              </h2>
              <p className="text-center text-sm md:text-base font-bold mb-8 md:mb-12 text-balance" style={{ color: config.gold }}>
                {"A Legacy Forged in Steel. A Tribute to Service. A Gift Worthy of a West Point Graduate."}
              </p>

              <div className="max-w-4xl mx-auto space-y-8">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"The United States Military Academy Class of 2027\u2019s Custom GLOCK is more than a firearm\u2014it is a commemorative heirloom created to honor one of life\u2019s greatest achievements: earning a commission as an officer in the United States Army."}
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"Every pistol begins as a GLOCK and is transformed through an extensive deep-laser engraving process that captures the history, traditions, character, and fighting spirit of West Point and the Class of 2027. The slide is precision-engraved, polished to highlight every detail, and protected with a durable Cerakote coating designed to preserve the artwork for generations."}
                </p>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USMA_2027_DESCRIPTION_IMAGES}
                    index={2}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"Honoring the Class of 2027"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The class side of the slide is dedicated to the Class of 2027 and incorporates the defining elements of their crest and identity. At the forward portion stands "}
                    <strong className="font-semibold text-foreground">{"President George Washington"}</strong>
                    {", representing both the Washington Monument that overlooks the Plain at West Point and the original commander of the Continental Army\u2014the foundational leader of the force these cadets will one day lead. Next appears the iconic West Point "}
                    <strong className="font-semibold text-foreground">{"tar bucket"}</strong>
                    {", the distinctive parade shako worn by cadets with its black plume. This tall, formal headdress has long symbolized the discipline, precision, and timeless traditions of the Corps of Cadets on parade."}
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Flowing next is the class motto: "}
                    <strong className="font-semibold text-foreground">{"Earned, Not Given"}</strong>
                    {". Unique to this class crest are the "}
                    <strong className="font-semibold text-foreground">{"crossed M14 rifles"}</strong>
                    {" held in the talons of the "}
                    <strong className="font-semibold text-foreground">{"eagle"}</strong>
                    {". The bald eagle has long stood as a national symbol of strength, vigilance, and freedom; at West Point it also represents the Academy\u2019s enduring commitment to the defense of the nation. The crossed rifles evoke the Infantry\u2014the Queen of Battle\u2014and the aggressive, close-combat spirit that defines the Class of 2027. Completing the design at the aft of the slide is "}
                    <strong className="font-semibold text-foreground">{"USMA"}</strong>
                    {"."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USMA_2027_DESCRIPTION_IMAGES}
                    index={3}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"The Future Force"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The opposite side of the slide honors the combined-arms power of the modern Army that the Class of 2027 will lead. Toward the muzzle is an "}
                    <strong className="font-semibold text-foreground">{"M1 Abrams main battle tank"}</strong>
                    {" firing its cannon. Next appears an "}
                    <strong className="font-semibold text-foreground">{"infantryman"}</strong>
                    {" in the prone position, facing forward and ready to engage. Further aft is the barrel of an "}
                    <strong className="font-semibold text-foreground">{"M777 howitzer"}</strong>
                    {", followed by an "}
                    <strong className="font-semibold text-foreground">{"AH-64 Apache attack helicopter"}</strong>
                    {" armed with Hellfire missiles, poised to strike. Completing the design at the rear is the word "}
                    <strong className="font-semibold text-foreground">{"ARMY"}</strong>
                    {"."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USMA_2027_DESCRIPTION_IMAGES}
                    index={4}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Tribute to the Academy"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The top of the slide celebrates the United States Military Academy and the institution that forged the Class of 2027. A "}
                    <strong className="font-semibold text-foreground">{"cadet sword"}</strong>
                    {" runs the length of the slide. From rear to forward appears the "}
                    <strong className="font-semibold text-foreground">{"helmet and sword of Athena"}</strong>
                    {"\u2014the Greek goddess of wisdom and just warfare whose helmet has been a primary institutional symbol of West Point for well over a century, representing the fusion of intellectual excellence and martial skill. A banner bearing "}
                    <strong className="font-semibold text-foreground">{"CLASS OF 2027"}</strong>
                    {" is incorporated into the design. Tucked with the sword is "}
                    <strong className="font-semibold text-foreground">{"MDCCCII"}</strong>
                    {", the Roman numerals for 1802, the year of West Point\u2019s founding."}
                  </p>
                </div>

                <div className="space-y-3">
                  <ExpandableImage
                    images={USMA_2027_DESCRIPTION_IMAGES}
                    index={6}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"The Legacy Class"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Along one side rail appear "}
                    <strong className="font-semibold text-foreground">{"olive leaves and olives"}</strong>
                    {"\u2014traditional symbols of peace held in the talons of the eagle on both the Academy coat of arms and class crests. Here they frame the legacy pairing of "}
                    <strong className="font-semibold text-foreground">{"77 / 27"}</strong>
                    {", binding the Class of 2027 to its legacy class of 1977 and affirming the unbroken continuity of the Long Gray Line. On the opposite rail are "}
                    <strong className="font-semibold text-foreground">{"oak leaves and acorns"}</strong>
                    {", classical symbols of strength, endurance, and resilience. Alongside them runs the enduring Academy motto "}
                    <strong className="font-semibold text-foreground">{"Duty, Honor, Country"}</strong>
                    {"\u2014the three words that have defined West Point\u2019s purpose and character since the coat of arms was formally adopted in 1898."}
                  </p>
                  <ExpandableImage
                    images={USMA_2027_DESCRIPTION_IMAGES}
                    index={5}
                    accentColor={config.gold}
                    className="rounded-lg"
                  />
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"Custom Finishes and Upgrades"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"The frame and complementary components receive a distinctive finish package selected to honor Army heritage while remaining fully functional. Performance upgrades are finished to match the commemorative theme so that the pistol is both a presentation piece and a battle-ready sidearm."}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {[7, 8].map((imageIndex) => (
                      <ExpandableImage
                        key={imageIndex}
                        images={USMA_2027_DESCRIPTION_IMAGES}
                        index={imageIndex}
                        accentColor={config.gold}
                        className="rounded-lg"
                      />
                    ))}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Presentation Worthy of the Occasion"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Each USMA Class of 2027 Custom GLOCK is housed in a purpose-built presentation case. The interior features Academy-inspired elements, dense closed-cell foam that securely holds the pistol and magazines, and a lower compartment for additional magazines and personal keepsakes. The case is built to protect a firearm that is meant to be carried, trained with, and passed down\u2014not merely displayed."}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {[9, 10].map((imageIndex) => (
                      <ExpandableImage
                        key={imageIndex}
                        images={USMA_2027_DESCRIPTION_IMAGES}
                        index={imageIndex}
                        accentColor={config.gold}
                        className="rounded-lg"
                      />
                    ))}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold" style={{ color: config.gold }}>{"A Gift That Lasts a Lifetime"}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                    {"Whether purchased for a graduating cadet, a proud parent, a family member, a sponsor, or a mentor, the USMA Class of 2027\u2019s Custom GLOCK stands as a lasting tribute to sacrifice, achievement, and the beginning of a career dedicated to serving the nation."}
                  </p>
                </div>

                <p className="text-center text-base md:text-lg font-bold text-balance" style={{ color: config.gold }}>
                  {"Commemorate the Journey. Honor the Accomplishment. Establish the Legacy."}
                </p>
              </div>
            </section>
          ) : (
            <section className="container mx-auto px-4 py-8 md:py-16 border-t border-border">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10" style={{ color: config.gold }}>
                {"GLOCK 19X V"}
              </h2>
              
              <div className="max-w-4xl mx-auto space-y-6">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"The GLOCK 19X V pistol combines the best features of two of the most popular and most trusted field-tested GLOCK pistols into one. The full-size GLOCK 17 frame and the compact GLOCK 19 slide have joined forces to produce the ideal pistol for all conditions and all situations. The G19X V pistol comes in the coyote color with a nPVD slide coating to prevent corrosion. Additional features include the GLOCK Marksman Barrel (GMB), no finger grooves, and ambidextrous slide stop levers. Included with the pistol is a standard 17-round magazine, two 17+2-round magazines, and a custom Firstie Firearms pistol case."}
                </p>
                
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-serif">
                  {"The SAFE ACTION\u00AE System is a fully automatic safety system consisting of three passive, independently operating, mechanical safeties. All three safeties disengage sequentially as the trigger is pulled and automatically re-engage when the trigger is released."}
                </p>
              </div>
            </section>
          )}

          {/* Technical Data Section */}
          <section className="container mx-auto px-4 py-8 md:py-16 border-t border-border">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12" style={{ color: config.gold }}>
              {"Technical Data"}
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {/* Caliber */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"Caliber"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"9x19 mm"}</div>
                </div>
                
                {/* System */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"System"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"Safe Action\u00AE"}</div>
                </div>
                
                {/* Mag Capacity */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"Mag. Capacity"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"2x19 & 1x17"}</div>
                </div>
                
                {/* Barrel Length */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"Barrel Length"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"102 mm | 4.02 inch"}</div>
                </div>
                
                {/* Weight without magazine */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"Weight (no mag)"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"625 g | 22.05 oz"}</div>
                </div>
                
                {/* Weight with empty magazine */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"Weight (empty mag)"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"704 g | 24.83 oz"}</div>
                </div>
                
                {/* Weight with loaded magazine */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"Weight (loaded mag)"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"890 g | 31.39 oz"}</div>
                </div>
                
                {/* Trigger Pull */}
                <div className="border-2 rounded-lg p-4 text-center" style={{ borderColor: config.gold }}>
                  <div className="text-xs text-muted-foreground mb-1">{"Trigger Pull"}</div>
                  <div className="text-sm md:text-base font-bold" style={{ color: config.gold }}>{"26 N"}</div>
                </div>
              </div>
            </div>
          </section>
        </div>{/* end right flex-1 */}
      </div>{/* end below-hero flex row */}

      {/* Product Details — mobile only, shown below description */}
      {!pageTitle && (
        <div className="block lg:hidden border-t border-border px-6 py-8 space-y-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">What&apos;s Included</h2>

          {/* Package Contents */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Package Contents</h3>
            <ul className="space-y-1.5">
              {[
                `One finished ${config.shortName} ${classYear} commemorative GLOCK 19X V`,
                "One custom two-level protective presentation case",
                "Two 17+2-round factory magazines",
                "One 17-round factory magazine",
                "State-compliant magazines provided where required by law",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Base Firearm */}
          <div className="space-y-2 pt-4 border-t border-border">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Base Firearm</h3>
            <ul className="space-y-1.5">
              {[
                "GLOCK 19X V",
                "9x19 mm",
                "Marksman Barrel",
                "Safe Action System",
                "Tritium Night Sights",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Custom Components */}
          <div className="space-y-2 pt-4 border-t border-border">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Custom Components</h3>
            <ul className="space-y-1.5">
              {[
                "Overwatch Precision DAT trigger shoe",
                "SLR Rifleworks magwell",
                "Deep multi-layer laser engraving",
                "Hand-finishing and polishing",
                ...(academy === "USNA" && classYear === "Class of 2027"
                  ? ["Custom Cerakote - Battleship Gray", "Custom Cerakote - Admiral Bronze"]
                  : ["Custom Cerakote"]),
                "Custom two-level presentation case",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Included Magazines */}
          <div className="space-y-2 pt-4 border-t border-border">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Included Magazines</h3>
            <ul className="space-y-1.5">
              {[
                "Two 17+2-round factory magazines",
                "One 17-round factory magazine",
                "State-compliant magazines provided where required by law",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {isOrderable2027 && (
            /* Purchase Restrictions */
            <div className="space-y-2 pt-4 border-t border-border">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Purchase Restrictions</h3>
              <p className="text-sm text-muted-foreground">This firearm is not available for sale or shipment to:</p>
              <ul className="space-y-1.5">
                {["California", "District of Columbia"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: config.gold }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Sticky action: commerce for USNA 2027, release signup for all other classes, contact for reunions. */}
      <StickyOrderButton
        label={`Order ${classYear} Pistol`}
        gold={config.gold}
        academy={config.name}
        classYear={classYear}
        mode={pageTitle ? "contact" : productConfigured ? "commerce" : "release"}
        contactHref={pageTitle ? `/reunion-inquiry?academy=${academy}` : undefined}
        productKey={productKey}
        isConfigured={productConfigured}
      />
      <AcademyDisclaimer academy={academy} />
    </div>
  )
}
