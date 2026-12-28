"use client"

import { useCallback, useEffect, useState, type KeyboardEvent, type ReactNode } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const GOLD = "#b8946a"

type FaqItem = {
  id: string
  question: string
  answer: ReactNode
  /** Plain-text version for FAQPage structured data when `answer` is JSX. */
  schemaText?: string
}
type FaqCategory = { id: string; title: string; items: FaqItem[] }

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 pl-1">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: GOLD }} />
          {item}
        </li>
      ))}
    </ul>
  )
}

const ACADEMY_LINKS = [
  { name: "Naval Academy", href: "/naval-academy-graduation-gifts" },
  { name: "West Point", href: "/west-point-graduation-gifts" },
  { name: "Air Force Academy", href: "/air-force-academy-graduation-gifts" },
  { name: "Coast Guard Academy", href: "/coast-guard-academy-graduation-gifts" },
  { name: "Merchant Marine Academy", href: "/merchant-marine-academy-graduation-gifts" },
]

const USNA_COMPONENTS = [
  "Overwatch Precision DAT trigger shoe",
  "SLR Rifleworks magwell",
  "Deep multi-layer laser engraving",
  "Hand-finishing and polishing",
  "Tungsten Cerakote",
  "Burnt Bronze Cerakote",
  "Custom two-level protective presentation case",
]

const STATE_COMPLIANCE_OPTIONS = [
  "Supplying compliant-capacity magazines.",
  "Shipping the firearm without magazines when required by law.",
  "Coordinating with your receiving gun dealer (FFL) to ensure your order is transferred in accordance with state regulations.",
]

const MARYLAND_TRANSPORT_RULES = [
  "TSA airline transportation requirements.",
  "Federal interstate transportation laws, including 18 U.S.C. § 926A, where applicable.",
  "Maryland's laws governing the transportation and carrying of handguns.",
]

const categories: FaqCategory[] = [
  {
    id: "graduation-timelines",
    title: "Graduation & Commissioning Timelines",
    items: [
      {
        id: "academy-release-schedules",
        question: "Do all five academies follow the same release schedule?",
        answer: (
          <div className="space-y-3">
            <p>
              {
                "No. Each academy and class has its own release schedule, product availability, and design process. Visit your academy's page for the classes and release information that apply to your cadet or midshipman:"
              }
            </p>
            <ul className="space-y-1.5 pl-1">
              {ACADEMY_LINKS.map((academy) => (
                <li key={academy.href} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: GOLD }} />
                  <Link href={academy.href} className="underline underline-offset-2 hover:text-foreground">
                    {academy.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ),
        schemaText:
          "No. Each academy and class has its own release schedule, product availability, and design process. Visit your academy's page — Naval Academy, West Point, Air Force Academy, Coast Guard Academy, or Merchant Marine Academy — for the classes and release information that apply to your cadet or midshipman.",
      },
      {
        id: "usna-2027-orders",
        question: "When do USNA Class of 2027 orders open?",
        answer:
          "Orders for the USNA Class of 2027 commemorative pistol are open now. Orders received before April 1, 2027 have a planned delivery date of May 1, 2027, so the pistol and presentation case are received in time for graduation and commissioning.",
      },
      {
        id: "usna-2027-after-graduation",
        question: "Can I order the USNA Class of 2027 pistol after graduation?",
        answer:
          "Yes. The Class of 2027 design will remain available after graduation. Orders placed outside the scheduled production batch have an estimated six-month production timeline.",
      },
    ],
  },
  {
    id: "production-schedules",
    title: "Production Schedules",
    items: [
      {
        id: "made-to-order",
        question: "Is each pistol made to order?",
        answer:
          "Yes. Each commemorative pistol is built individually to order. Firstie Firearms does not maintain pre-built inventory.",
      },
      {
        id: "usna-2027-batch-deadlines",
        question: "What are the USNA Class of 2027 batch deadlines?",
        answer: (
          <div className="space-y-3">
            <p>{"The Class of 2027 production schedule includes one batch:"}</p>
            <div className="border border-border rounded-sm divide-y divide-border">
              <div className="px-4 py-3 space-y-0.5">
                <p className="font-semibold text-foreground">{"Commissioning Delivery Batch"}</p>
                <p>{"Order by April 1, 2027 to be included in the batch scheduled for delivery before Commissioning Week."}</p>
                <p>{"Estimated delivery: May 1, 2027"}</p>
              </div>
            </div>
          </div>
        ),
        schemaText:
          "The Class of 2027 production schedule includes one batch: the Commissioning Delivery Batch. Order by April 1, 2027 to be included in the batch scheduled for delivery before Commissioning Week. Estimated delivery: May 1, 2027.",
      },
      {
        id: "delivery-dates-guaranteed",
        question: "Are delivery dates guaranteed?",
        answer:
          "Delivery dates are estimates and are not guaranteed. Production schedules are planned around the academy calendar, and we will communicate updates if timelines change.",
      },
      {
        id: "lead-time",
        question: "What is the normal lead time after the scheduled batch?",
        answer:
          "Orders placed outside the scheduled production batch have an estimated six-month production timeline from the date of order.",
      },
    ],
  },
  {
    id: "eligibility-restrictions",
    title: "Eligibility & Restrictions",
    items: [
      {
        id: "gift-for-cadet-or-midshipman",
        question: "Can a parent buy the pistol as a gift for their midshipman or cadet?",
        answer:
          "Yes. A parent or family member may purchase the pistol as a gift. Firstie Firearms will ship the firearm to a licensed gun dealer (FFL) that can legally complete the transfer to the intended recipient. The recipient will complete the required background check and paperwork with the dealer and must be legally eligible to receive the firearm under applicable federal, state, and local laws.",
      },
      {
        id: "state-compliance",
        question: "Will my firearm be compliant with my state's laws?",
        answer: (
          <div className="space-y-3">
            <p>{"Yes. Firstie Firearms is committed to shipping every firearm in compliance with applicable federal, state, and local laws."}</p>
            <p>{"Because firearm and magazine laws vary by state, your package may differ slightly depending on where it is being transferred."}</p>
            <p>{"For customers in states with magazine-capacity restrictions, Firstie Firearms will provide a state-compliant configuration whenever possible. Depending on your state's requirements, this may include:"}</p>
            <Bullets items={STATE_COMPLIANCE_OPTIONS} />
            <p>{"Our goal is to provide the same premium commemorative firearm to customers nationwide while ensuring every shipment complies with the laws of the destination state."}</p>
            <p>{"If you have questions about your state's requirements, please contact us before placing your order. We're happy to help coordinate with your local gun dealer (FFL)."}</p>
          </div>
        ),
        schemaText: [
          "Yes. Firstie Firearms is committed to shipping every firearm in compliance with applicable federal, state, and local laws.",
          "Because firearm and magazine laws vary by state, your package may differ slightly depending on where it is being transferred.",
          "For customers in states with magazine-capacity restrictions, Firstie Firearms will provide a state-compliant configuration whenever possible. Depending on your state's requirements, this may include:",
          ...STATE_COMPLIANCE_OPTIONS,
          "Our goal is to provide the same premium commemorative firearm to customers nationwide while ensuring every shipment complies with the laws of the destination state.",
          "If you have questions about your state's requirements, please contact us before placing your order. We're happy to help coordinate with your local gun dealer (FFL).",
        ].join(" "),
      },
      {
        id: "bringing-pistol-into-maryland",
        question: "I purchased my pistol in another state. Can I bring it into Maryland?",
        answer: (
          <div className="space-y-3">
            <p>{"In many cases, yes."}</p>
            <p>{"Maryland law generally does not prohibit the possession of a detachable magazine capable of holding more than 10 rounds. Instead, Maryland law primarily restricts the manufacture, sale, offer for sale, purchase, receipt, or transfer of detachable magazines over 10 rounds within Maryland. See Maryland Criminal Law § 4-305."}</p>
            <p>{"If you lawfully purchased your firearm and magazines outside Maryland, you may, in many circumstances, legally possess them in Maryland. However, the legality of any particular situation depends on factors such as how the firearm was acquired, how it is transported, and your individual circumstances."}</p>
            <p>{"If you are flying with a firearm, you must also comply with:"}</p>
            <Bullets items={MARYLAND_TRANSPORT_RULES} />
            <p>{"Because firearm laws change and individual circumstances vary, Firstie Firearms recommends reviewing current federal and state laws or consulting your local gun dealer (FFL) or a qualified attorney if you have questions about transporting firearms into Maryland."}</p>
          </div>
        ),
        schemaText: [
          "In many cases, yes.",
          "Maryland law generally does not prohibit the possession of a detachable magazine capable of holding more than 10 rounds. Instead, Maryland law primarily restricts the manufacture, sale, offer for sale, purchase, receipt, or transfer of detachable magazines over 10 rounds within Maryland. See Maryland Criminal Law § 4-305.",
          "If you lawfully purchased your firearm and magazines outside Maryland, you may, in many circumstances, legally possess them in Maryland. However, the legality of any particular situation depends on factors such as how the firearm was acquired, how it is transported, and your individual circumstances.",
          "If you are flying with a firearm, you must also comply with:",
          ...MARYLAND_TRANSPORT_RULES,
          "Because firearm laws change and individual circumstances vary, Firstie Firearms recommends reviewing current federal and state laws or consulting your local gun dealer (FFL) or a qualified attorney if you have questions about transporting firearms into Maryland.",
        ].join(" "),
      },
      {
        id: "domestic-orders-only",
        question: "Do you ship outside the United States?",
        answer:
          "At this time, Firstie Firearms does not accept or ship orders outside of the United States, including U.S. territories.",
      },
    ],
  },
  {
    id: "dealer-delivery",
    title: "Delivery & Receiving Gun Dealer (FFL)",
    items: [
      {
        id: "why-ship-to-dealer",
        question: "Why can't the pistol ship directly to my home?",
        answer:
          "Federal law requires that serialized firearms be transferred through a licensed gun dealer (FFL). The pistol ships from Firstie Firearms to a gun dealer of your choosing, who then completes the transfer to you in compliance with all applicable federal and state requirements.",
      },
      {
        id: "find-receiving-dealer",
        question: "How do I find a receiving gun dealer (FFL)?",
        answer:
          "Any federally licensed gun dealer (FFL) can receive your pistol. Most gun stores, sporting goods stores, and pawnshops with a firearms license will accept transfers. Contact dealers in your area to confirm they accept incoming transfers and to ask about their transfer fee before placing your order.",
      },
      {
        id: "dealer-license",
        question: "Where should the dealer send its license?",
        answer:
          "Following your purchase, you will receive an email from Firstie Firearms with instructions for submitting a copy of your receiving gun dealer's Federal Firearms License (FFL). We must have a copy of the dealer's license on file before the pistol can ship.",
      },
      {
        id: "dealer-transfer-fee",
        question: "Who pays the dealer transfer fee?",
        answer:
          "The transfer fee charged by your receiving gun dealer (FFL) is separate from the purchase price and is paid directly to that dealer. Transfer fees vary by dealer.",
      },
    ],
  },
  {
    id: "whats-included",
    title: "What's Included",
    items: [
      {
        id: "magazines-included",
        question: "How many magazines are included?",
        answer:
          "Each pistol ships with three factory magazines: one 17-round magazine and two 17+2-round magazines.",
      },
      {
        id: "reduced-capacity-magazines",
        question: "Are reduced-capacity magazines available?",
        answer:
          "Yes. For customers in states with magazine-capacity restrictions, Firstie Firearms will provide compliant-capacity magazines whenever possible. Where required by law, the firearm may instead ship without magazines. We coordinate with your receiving gun dealer (FFL) so your order is transferred in accordance with your state's regulations. If you have questions about your state's requirements, please contact us before placing your order.",
      },
      {
        id: "presentation-case",
        question: "What is included with the case?",
        answer:
          "The completed pistol is housed in a custom two-level protective presentation case. The upper level displays the pistol and is designed to present the firearm as a commemorative piece. The lower level provides dedicated storage for the included magazines. Dense, closed-cell black-core foam protects all contents.",
      },
    ],
  },
  {
    id: "product-information",
    title: "Product Information",
    items: [
      {
        id: "base-firearm",
        question: "What firearm is used?",
        answer:
          "Each commemorative pistol is built on a factory-new, unfired GLOCK 19X V chambered in 9x19 mm. The base firearm includes the factory GLOCK Marksman Barrel, factory passive Safe Action system, and factory tritium sights.",
      },
      {
        id: "usna-2027-components",
        question: "What custom components are installed on the USNA Class of 2027 pistol?",
        answer: (
          <div className="space-y-2">
            <p>{"The following components are installed on every USNA Class of 2027 pistol:"}</p>
            <Bullets items={USNA_COMPONENTS} />
          </div>
        ),
        schemaText: `The following components are installed on every USNA Class of 2027 pistol: ${USNA_COMPONENTS.join(", ")}.`,
      },
      {
        id: "test-fire",
        question: "Does Firstie Firearms test-fire the completed pistol?",
        answer:
          "No. Each pistol is factory-new and remains unfired by Firstie Firearms. The completed build is inspected and finished, but not fired.",
      },
    ],
  },
  {
    id: "ordering-policies",
    title: "Ordering, Cancellations & Policies",
    items: [
      {
        id: "pricing",
        question: "What does the product cost?",
        answer: "Pricing is listed on each class's product page.",
      },
      {
        id: "full-payment",
        question: "Is full payment required at the time of ordering?",
        answer: "Yes. Full payment is required to place an order and secure your production slot.",
      },
      {
        id: "financing",
        question: "Is financing available?",
        answer:
          "Financing is not currently available. Payment may be made by check, money order, Visa, or Mastercard. Discover and American Express are not accepted.",
      },
      {
        id: "cancellations",
        question: "Can I cancel my order? Are all sales final?",
        answer:
          "We allow a 24-hour window from the time of purchase to request a cancellation. After that period, all sales are final. By agreeing to our Terms and Conditions at checkout, you acknowledge and accept this policy.",
      },
    ],
  },
]

const ALL_ITEM_IDS = new Set(categories.flatMap((cat) => cat.items.map((item) => item.id)))

function focusSiblingTrigger(current: HTMLElement, key: string) {
  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-faq-trigger]"))
  const index = triggers.indexOf(current as HTMLButtonElement)
  if (index === -1) return false
  const next =
    key === "ArrowDown"
      ? triggers[(index + 1) % triggers.length]
      : key === "ArrowUp"
        ? triggers[(index - 1 + triggers.length) % triggers.length]
        : key === "Home"
          ? triggers[0]
          : key === "End"
            ? triggers[triggers.length - 1]
            : null
  if (!next) return false
  next.focus()
  return true
}

function FaqAccordionItem({
  item,
  open,
  onToggle,
}: {
  item: FaqItem
  open: boolean
  onToggle: (id: string) => void
}) {
  const triggerId = `${item.id}-trigger`
  const panelId = `${item.id}-answer`

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (focusSiblingTrigger(event.currentTarget, event.key)) event.preventDefault()
  }

  return (
    <div id={item.id} className="border-b border-border last:border-b-0 scroll-mt-24">
      <h3>
        <button
          id={triggerId}
          type="button"
          data-faq-trigger
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggle(item.id)}
          onKeyDown={handleKeyDown}
          className="w-full flex items-start justify-between gap-4 py-4 text-left"
        >
          <span className="font-semibold text-foreground text-sm md:text-base leading-snug">
            {item.question}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn("w-4 h-4 shrink-0 mt-0.5 transition-transform duration-200", open && "rotate-180")}
            style={{ color: GOLD }}
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        hidden={!open}
        className="pb-4 text-sm md:text-base text-muted-foreground leading-relaxed space-y-2"
      >
        {item.answer}
      </div>
    </div>
  )
}

export function FaqPage() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set())

  const toggle = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
        window.history.replaceState(null, "", `#${id}`)
      }
      return next
    })
  }, [])

  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!ALL_ITEM_IDS.has(id)) return
      setOpenIds((prev) => new Set(prev).add(id))
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start" })
        document.getElementById(`${id}-trigger`)?.focus({ preventScroll: true })
      })
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [])

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        url: `https://www.firstiefirearms.com/faq#${item.id}`,
        acceptedAnswer: {
          "@type": "Answer",
          text: typeof item.answer === "string" ? item.answer : (item.schemaText ?? item.question),
        },
      })),
    ),
  }

  return (
    <div className="min-h-screen pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative min-h-[25vh] md:min-h-[30vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/custom-tactical-glock-pistol-close-up-on-dark-back.jpg"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ color: GOLD }}>
            {"Frequently Asked Questions"}
          </h1>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-3xl mx-auto space-y-10 md:space-y-14">
          <nav aria-label="FAQ topics">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="text-muted-foreground underline-offset-4 hover:underline hover:text-foreground"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {categories.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className="space-y-1 pt-8 md:pt-10 border-t border-border scroll-mt-20"
            >
              <h2 className="text-xl md:text-2xl font-bold mb-4" style={{ color: GOLD }}>
                {cat.title}
              </h2>
              <div className="divide-y divide-border border-t border-border">
                {cat.items.map((item) => (
                  <FaqAccordionItem key={item.id} item={item} open={openIds.has(item.id)} onToggle={toggle} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
