"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import type { Academy } from "@/types"
import {
  academyCollectionHref,
  getFeaturedClassYear,
  getComingSoonLabel,
  isPreviewImageGrayedOut,
} from "@/lib/academies"

const academyData = {
  USNA: {
    name: "Naval Academy",
    shortName: "USNA",
    tagline: "Duty, Honor, Loyalty",
    borderColor: "#002147",
    goldColor: "#b99a6a",
  },
  USMA: {
    name: "Military Academy",
    shortName: "USMA",
    tagline: "Duty, Honor, Country",
    borderColor: "#b99a6a",
    goldColor: "#b99a6a",
  },
  USAFA: {
    name: "Air Force Academy",
    shortName: "USAFA",
    tagline: "Integrity, Service, Excellence",
    borderColor: "#6b7280",
    goldColor: "#b99a6a",
  },
  USCGA: {
    name: "Coast Guard Academy",
    shortName: "USCGA",
    tagline: "Honor, Respect, Devotion",
    borderColor: "#003366",
    goldColor: "#b99a6a",
  },
  USMMA: {
    name: "Merchant Marine Academy",
    shortName: "USMMA",
    tagline: "Acta Non Verba",
    borderColor: "#6b7280",
    goldColor: "#b99a6a",
  },
}

const PLACEHOLDER_PISTOL_SRC = "/custom-glock-pistol-.jpg"

export function MainHero() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/usna-2027/usna-collection-hero-pistol.jpg"
            alt="Custom commemorative GLOCK pistol for service academy graduation"
            fill
            preload
            sizes="100vw"
            className="object-cover opacity-30"
          />
        </div>

        <div className="container mx-auto px-4 z-10 text-center space-y-4">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="space-y-3">
            <h1 className="text-base sm:text-2xl md:text-3xl font-sans text-foreground leading-relaxed text-balance md:whitespace-nowrap">
              {"Service Academy Graduation Gifts & Commemorative Pistols"}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-sans text-balance max-w-3xl mx-auto">
              {"Forged in Tradition | Establishing a Legacy"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Academy Selection Grid */}
      <section className="container mx-auto px-4 py-8 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-8">
          {(Object.keys(academyData) as Academy[]).map((academy, index) => {
            const featuredYear = getFeaturedClassYear(academy)
            const grayedOut = isPreviewImageGrayedOut(academy, featuredYear)

            return (
              <motion.div
                key={academy}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col gap-3 md:gap-4 md:col-span-2 ${index === 3 ? "md:col-start-2" : ""}`}
              >
                <h2 className="flex items-end justify-center text-base md:text-lg font-bold tracking-wide text-center text-balance md:min-h-14 lg:min-h-0" style={{ color: "#b8946a" }}>{academyData[academy].name}</h2>

                <Link href={academyCollectionHref(academy)} className="block">
                <Card
                  className="relative overflow-hidden border-2 hover:border-secondary transition-all duration-300 cursor-pointer group h-[350px] md:h-[500px]"
                  style={{ borderColor: academyData[academy].borderColor }}
                >
                  {academy !== "USNA" && academy !== "USAFA" && (
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 z-10" />
                  )}

                  <Image
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    src={
                      academy === "USNA"
                        ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Case%20smaller-QrdGdFpMMZSUQEvISqByv322NB5tTM.jpg"
                        : academy === "USMA"
                          ? "/images/usma-2027-hero.jpg"
                      : academy === "USAFA"
                        ? "/images/usafa-2027-hero.jpg"
                            : PLACEHOLDER_PISTOL_SRC
                    }
                    alt={
                      academy === "USNA"
                        ? "Commemorative USNA Class Pistol displayed in an open case with a Naval Academy plaque"
                        : academy === "USMA"
                          ? "USMA Class of 2027 commemorative GLOCK in its open presentation case with the Earned Not Given plaque, resting on an Army tank"
                          : academy === "USAFA"
                            ? "USAFA Class of 2027 commemorative GLOCK 19X V with engraved slide"
                            : `Preview photo of a custom GLOCK pistol \u2014 ${academyData[academy].name} artwork not yet released`
                    }
                    className="object-cover scale-[1.12] group-hover:scale-[1.18] transition-transform duration-500"
                    style={academy === "USAFA" && grayedOut ? { filter: "grayscale(100%) brightness(0.5)" } : undefined}
                  />

                  <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col items-start justify-start gap-3 p-4 min-[360px]:flex-row min-[360px]:justify-between md:flex-col md:justify-start lg:flex-row lg:justify-between lg:gap-4 lg:p-6">
                    <div className="flex min-w-0 flex-col gap-2 lg:gap-3">
                      <h3 className="whitespace-nowrap text-2xl lg:text-3xl font-bold leading-tight" style={{ color: academyData[academy].goldColor }}>
                        {academyData[academy].shortName}
                      </h3>
                      <p className="min-h-10 text-sm leading-5 text-white font-serif">{academyData[academy].tagline}</p>
                    </div>

                    <div className="flex max-w-full shrink-0 flex-col items-start gap-2 text-left min-[360px]:max-w-[55%] min-[360px]:items-end min-[360px]:text-right md:max-w-full md:items-start md:text-left lg:max-w-[55%] lg:items-end lg:text-right">
                      <div
                        className="inline-flex max-w-full flex-col self-start min-[360px]:self-end md:self-start lg:self-end px-2 py-1 text-left text-xs font-mono border rounded"
                        style={{
                          borderColor: academyData[academy].goldColor,
                          color: academyData[academy].goldColor,
                          backgroundColor: "rgba(0, 0, 0, 0.72)",
                        }}
                      >
                        {getComingSoonLabel(academy, featuredYear)
                          .split(" - ")
                          .map((part, index, parts) => (
                            <span key={part} className="whitespace-nowrap">
                              {index < parts.length - 1 ? `${part} -` : part}
                            </span>
                          ))}
                      </div>
                      <div
                        className="inline-block max-w-full self-start min-[360px]:self-end md:self-start lg:self-end break-words px-3 py-1 text-right text-xs font-mono border rounded"
                        style={{
                          borderColor: academyData[academy].goldColor,
                          color: academyData[academy].goldColor,
                          backgroundColor: "rgba(0, 0, 0, 0.72)",
                        }}
                      >
                        {"LIMITED EDITION"}
                      </div>
                    </div>
                  </div>
                </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Founders Section */}
      <section id="heritage" className="container mx-auto px-4 py-16 border-t border-border">
        <div className="text-center px-4">
          <p className="text-lg text-muted-foreground font-serif leading-relaxed">
            {"Founded by Academy graduates and family, Firstie Firearms creates custom firearms rooted in honor, service, and tradition."}
          </p>
          <p className="text-lg text-muted-foreground font-serif leading-relaxed mt-2">
            {"Each piece serves as a symbol connecting those who carry it to the enduring legacy of military college graduates, past, present, and future."}
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="container mx-auto px-4 py-16 border-t border-border">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-xl md:text-2xl font-bold" style={{ color: "#b8946a" }}>
            {"Our Mission"}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-serif">
            {"At Firstie Firearms, our mission is to honor the service and sacrifice of military academy graduates by creating custom firearms that reflect their commitment to duty, honor, and country. We believe that those who have dedicated their lives to defending our nation deserve firearms crafted with the same precision, integrity, and excellence they demonstrated throughout their careers. Each limited-edition piece connects its owner to a brotherhood and sisterhood that spans generations—linking past, present, and future defenders of freedom."}
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-serif">
            {"We are committed to preserving the traditions and values of the Military Academy, Naval Academy, and Air Force Academy through our work. Through class-year-specific designs, we ensure that every firearm remains exclusive and meaningful. Firstie Firearms is more than a company\u2014it is a tribute to the Long Gray Line, the Fleet, and the Wild Blue Yonder."}
          </p>
        </div>
      </section>
    </div>
  )
}
