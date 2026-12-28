import type { Academy } from "@/types"

export interface AcademyFaqItem {
  question: string
  answer: string
}

export interface AcademyPageContent {
  breadcrumbLabel: string
  heroHeading: string
  heroParagraphs: string[]
  heroImageQuery: string
  /**
   * Optional real product photo to use for the collection-page hero instead
   * of the generic placeholder built from heroImageQuery. Only USNA sets
   * this today; USMA/USAFA keep using the placeholder until they have their
   * own real photography.
   */
  heroImageSrc?: string
  collectionHeading: string
  whyHeading: string
  whyParagraphs: string[]
  craftsmanshipHeading: string
  craftsmanshipParagraphs: string[]
  whoHeading: string
  whoParagraphs: string[]
  faqHeading: string
  faqs: AcademyFaqItem[]
}

/**
 * Evergreen, academy-specific copy for the academy collection pages.
 * Each academy's paragraphs are written independently (not templated from
 * a shared string) so no marketing copy is duplicated between academies.
 * All claims are limited to what the rest of the site already states —
 * no endorsement, affiliation, or relationship with USNA, USMA, USAFA, or
 * the Department of War is implied anywhere below.
 */
export const ACADEMY_PAGE_CONTENT: Record<Academy, AcademyPageContent> = {
  USNA: {
    breadcrumbLabel: "Naval Academy",
    heroHeading: "Naval Academy Graduation Gifts",
    heroParagraphs: [
      "Firstie Firearms builds made-to-order commemorative pistols for midshipmen graduating from the United States Naval Academy, with each class receiving its own engraving, finish, and presentation case.",
      "For four years in Annapolis, a class shares one crest, one motto, and one set of traditions before commissioning into the Navy or Marine Corps. The USNA Class of 2027 edition carries those class-specific symbols into the artwork, so the finished piece belongs to one class rather than to the Naval Academy in general.",
    ],
    heroImageQuery: "custom engraved GLOCK 19X V pistol USNA Naval Academy commemorative on dark tactical background",
    heroImageSrc: "/usna-2027/usna-collection-hero-pistol.jpg",
    collectionHeading: "Naval Academy Class Collection",
    whyHeading: "Designed to Mark the Transition from Midshipman to Officer",
    whyParagraphs: [
      "Graduation and commissioning from the United States Naval Academy represent the culmination of four demanding years and the beginning of a life of service in the Navy or Marine Corps. The Firstie Firearms Naval Academy Collection is built to honor that transition with a commemorative piece worthy of the accomplishment.",
      "Each class receives a design created specifically for its own place in Naval Academy history. The engraving, finishes, colors, and presentation are considered together so the finished piece reflects both the traditions of the Academy and the identity of the class it represents. It is not simply a Naval Academy-themed firearm. It is a piece created to mark one class, one commissioning, and one extraordinary milestone.",
    ],
    craftsmanshipHeading: "Every Detail Chosen With Purpose",
    craftsmanshipParagraphs: [
      "Each commemorative piece begins as a new GLOCK 19X V and is transformed through deep, multi-layer laser engraving, hand finishing, and carefully selected Cerakote finishes. Every color is chosen intentionally to complement the artwork and reflect the character and traditions of the sea services, creating a piece that feels distinguished without becoming ornamental for ornament's sake.",
      "That same attention extends to the presentation case. Each case is designed specifically for the Naval Academy Collection, with details that reinforce the history, traditions, and significance of Annapolis. From the pistol to the case that surrounds it, every element is considered as part of a single presentation built to honor the person receiving it.",
    ],
    whoHeading: "Built to Honor the Achievement—and Carry It Forward",
    whoParagraphs: [
      "The Naval Academy Collection is created for graduating midshipmen, parents and families marking commissioning, and alumni who want a lasting connection to their own class. Each piece is intended to be both commemorative and functional: a firearm that can be carried to the range today and, with proper care, passed forward as a reminder of the service, commitment, and achievement it represents.",
      "Because every edition is tied to a specific graduating class, the collection offers something more personal than a general Naval Academy keepsake. It marks the recipient's own place in the history of the Brigade and the moment they joined the generations of officers who came before them.",
    ],
    faqHeading: "Naval Academy Collection FAQ",
    faqs: [
      {
        question: "What classes are currently available in the Naval Academy collection?",
        answer:
          "The USNA Class of 2027 is the current commemorative edition and is available to order now. Additional class years appear on this page as they become available.",
      },
      {
        question: "Are the designs different for each graduating class?",
        answer:
          "Yes. Each class's pistol is engraved with artwork, mottos, and symbols specific to that class's own crest and traditions, rather than a single generic Naval Academy design.",
      },
      {
        question: "Can an alumnus order a previous class's design?",
        answer:
          "The class-specific design for each graduating year is available on that class's own page, linked from the collection above. Reach out to Firstie Firearms directly with questions about ordering a design from a class other than the current one.",
      },
      {
        question: "How do I view the current Naval Academy class design?",
        answer:
          "Select the Class of 2027 card above, or use the link in the collection grid, to go to the current USNA product page with full photography and specifications.",
      },
      {
        question: "Will additional Naval Academy classes be added to this page?",
        answer:
          "Yes. As new classes are released, they will be added directly to this collection page rather than requiring a new page, so this remains the permanent place to find every Naval Academy edition.",
      },
      {
        question: "Does Firstie Firearms ship the pistol directly to my home?",
        answer:
          "No. As with every Firstie Firearms product, the completed pistol ships to a licensed gun dealer (FFL) of your choosing, who completes the transfer to you in compliance with federal and state law.",
      },
    ],
  },
  USMA: {
    breadcrumbLabel: "United States Military Academy",
    heroHeading: "West Point Graduation Gifts",
    heroParagraphs: [
      "Firstie Firearms builds made-to-order commemorative pistols for cadets graduating from the United States Military Academy at West Point, with each class receiving its own engraving, finish, and presentation case.",
      "Every USMA class takes its own place in the Long Gray Line when its cadets commission into the Army. The Class of 2027 edition is designed around that class's identity, with finishes drawn from the military character of West Point rather than a single design repeated for every graduate.",
    ],
    heroImageQuery: "custom engraved GLOCK 19X V pistol USMA West Point commemorative on dark tactical background",
    collectionHeading: "Military Academy Class Collection",
    whyHeading: "Designed to Mark the Transition from Cadet to Officer",
    whyParagraphs: [
      "Graduation and commissioning from the United States Military Academy mark the end of four demanding years at West Point and the beginning of a career of service in the United States Army. The Firstie Firearms West Point Collection is built to commemorate that moment with a piece shaped by the traditions, character, and history of the Academy.",
      "Each class receives a design created specifically for its own place in the Long Gray Line. The engraving, finishes, colors, and presentation are developed together so the finished piece reflects both West Point and the class it was created to honor. Rather than producing a single design for every graduate, each edition is intended to preserve the identity of a particular class and the moment its members transitioned from cadets to commissioned officers.",
    ],
    craftsmanshipHeading: "Every Detail Chosen With Purpose",
    craftsmanshipParagraphs: [
      "Each commemorative piece begins as a new GLOCK 19X V and is transformed through deep, multi-layer laser engraving, careful hand finishing, and deliberately selected Cerakote finishes. Every color is hand selected to complement the artwork while drawing from the military character and traditions associated with West Point and the Army.",
      "The presentation case receives the same level of attention. Each case is detailed specifically for the West Point Collection, incorporating elements intended to reinforce the history, traditions, and significance of the Academy. Nothing is treated as an afterthought. The firearm, finishes, engraving, and case are designed as a complete presentation, with each decision made to honor the graduating and commissioning recipient.",
    ],
    whoHeading: "Built to Honor the Achievement—and Carry It Forward",
    whoParagraphs: [
      "The West Point Collection is created for graduating cadets, families celebrating commissioning, and alumni who want a lasting connection to their own class and Academy. Each piece is designed to live beyond the ceremony—as a functional firearm worthy of the range and a commemorative piece intended to be preserved for generations.",
      "Tying every edition to a specific graduating class makes the collection personal. It is not simply a reminder of West Point. It represents the recipient's own class, their years as a cadet, and their place within the Long Gray Line.",
    ],
    faqHeading: "United States Military Academy Collection FAQ",
    faqs: [
      {
        question: "What classes are currently available in the West Point collection?",
        answer:
          "The USMA Class of 2027 is the current commemorative edition and is available to order now. Additional class years appear on this page as they become available.",
      },
      {
        question: "Are the designs different for each graduating class?",
        answer:
          "Yes. Each class's pistol is intended to be engraved with artwork and symbols specific to that class, rather than a single design shared across all West Point graduates.",
      },
      {
        question: "Can an alumnus order a previous class's design?",
        answer:
          "The design for each graduating year is available on that class's own page, linked from the collection above. Contact Firstie Firearms directly with questions about ordering a design from a class other than the current one.",
      },
      {
        question: "How do I view the current West Point class design?",
        answer:
          "Select any class card above to go to that class's own page, where production status, photography, and specifications are posted as they become available.",
      },
      {
        question: "Will additional West Point classes be added to this page?",
        answer:
          "Yes. Future classes are added directly to this collection page rather than requiring a separate page, so this remains the permanent place to find every West Point edition.",
      },
      {
        question: "Does Firstie Firearms ship the pistol directly to my home?",
        answer:
          "No. As with every Firstie Firearms product, the completed pistol ships to a licensed gun dealer (FFL) of your choosing, who completes the transfer to you in compliance with federal and state law.",
      },
    ],
  },
  USAFA: {
    breadcrumbLabel: "Air Force Academy",
    heroHeading: "Air Force Academy Graduation Gifts",
    heroParagraphs: [
      "Firstie Firearms builds made-to-order commemorative pistols for cadets graduating from the United States Air Force Academy, with each class receiving its own engraving, finish, and presentation case.",
      "USAFA graduates commission into the Air Force or the Space Force and join the Long Blue Line. The Class of 2027 edition reflects the heritage of both services, with artwork and colors chosen for that class instead of a generic Academy design.",
    ],
    heroImageQuery: "custom engraved GLOCK 19X V pistol USAFA Air Force Academy commemorative on dark tactical background",
    collectionHeading: "Air Force Academy Class Collection",
    whyHeading: "Designed to Mark the Transition from Cadet to Officer",
    whyParagraphs: [
      "Graduation and commissioning from the United States Air Force Academy mark the culmination of four demanding years and the beginning of service as an officer in the United States Air Force or United States Space Force. The Firstie Firearms Air Force Academy Collection is created to commemorate that transition with a piece worthy of both the achievement and the responsibility that follows it.",
      "Each class receives a design developed specifically for its own identity and place in Academy history. The engraving, finishes, colors, and presentation are considered together so the completed piece reflects the traditions of the Academy while remaining distinctly connected to the class it was built to honor. Every edition is intended to capture a particular moment in the continuing story of the Long Blue Line.",
    ],
    craftsmanshipHeading: "Every Detail Chosen With Purpose",
    craftsmanshipParagraphs: [
      "Each commemorative piece begins as a new GLOCK 19X V and is transformed through deep, multi-layer laser engraving, hand finishing, and carefully selected Cerakote finishes. Every color is hand selected to complement the design and reflect the character, heritage, and traditions of the Air Force and Space Force.",
      "The presentation case is developed with the same intent. Each case is detailed specifically for the Air Force Academy Collection, with elements chosen to reinforce the identity and traditions of the Academy. The firearm and its presentation are treated as one complete piece, with every material, color, engraving detail, and design decision carefully considered to honor the graduating and commissioning recipient.",
    ],
    whoHeading: "Built to Honor the Achievement—and Carry It Forward",
    whoParagraphs: [
      "The Air Force Academy Collection is created for graduating cadets, families celebrating commissioning, and alumni looking for a meaningful connection to their own class. Each piece is designed to be both functional and commemorative—a firearm capable of being enjoyed at the range while also serving as a lasting reminder of the accomplishment it represents.",
      "Because each edition belongs to a specific graduating class, it carries a meaning that a general Academy keepsake cannot. It represents the recipient's own class, their years at the Academy, and their place within the generations of officers who continue the Long Blue Line.",
    ],
    faqHeading: "Air Force Academy Collection FAQ",
    faqs: [
      {
        question: "What classes are currently available in the Air Force Academy collection?",
        answer:
          "The USAFA Class of 2027 is the current commemorative edition and is available to order now. Additional class years appear on this page as they become available.",
      },
      {
        question: "Are the designs different for each graduating class?",
        answer:
          "Yes. Each class's pistol is intended to be engraved with artwork and symbols specific to that class, rather than a single design shared across all USAFA graduates.",
      },
      {
        question: "Can an alumnus order a previous class's design?",
        answer:
          "The design for each graduating year is available on that class's own page, linked from the collection above. Contact Firstie Firearms directly with questions about ordering a design from a class other than the current one.",
      },
      {
        question: "How do I view the current Air Force Academy class design?",
        answer:
          "Select any class card above to go to that class's own page, where production status, photography, and specifications are posted as they become available.",
      },
      {
        question: "Will additional Air Force Academy classes be added to this page?",
        answer:
          "Yes. Future classes are added directly to this collection page rather than requiring a separate page, so this remains the permanent place to find every USAFA edition.",
      },
      {
        question: "Does Firstie Firearms ship the pistol directly to my home?",
        answer:
          "No. As with every Firstie Firearms product, the completed pistol ships to a licensed gun dealer (FFL) of your choosing, who completes the transfer to you in compliance with federal and state law.",
      },
    ],
  },
  USCGA: {
    breadcrumbLabel: "Coast Guard Academy",
    heroHeading: "Coast Guard Academy Graduation Gifts",
    heroParagraphs: [
      "Firstie Firearms builds made-to-order commemorative pistols for cadets graduating from the United States Coast Guard Academy, with each class receiving its own engraving, finish, and presentation case.",
      "USCGA cadets spend four years in New London before commissioning into a service devoted to protecting lives, waterways, and the nation's shores. The first editions, for the Classes of 2028, 2029, and 2030, are being designed with members of each class, and you can sign up on any class page to be notified when it is released.",
    ],
    heroImageQuery: "custom engraved GLOCK 19X V pistol USCGA Coast Guard Academy commemorative on dark tactical background",
    collectionHeading: "Coast Guard Academy Class Collection",
    whyHeading: "Designed to Mark the Transition from Cadet to Officer",
    whyParagraphs: [
      "Graduation and commissioning from the United States Coast Guard Academy in New London mark the end of four demanding years and the beginning of service as an officer in the United States Coast Guard. The Firstie Firearms Coast Guard Academy Collection is built to honor that moment with a piece worthy of a service devoted to protecting lives, waterways, and the nation's shores.",
      "Each class receives a design created specifically for its own identity and place in Academy history. The engraving, finishes, colors, and presentation are developed together so the finished piece reflects both the maritime traditions of the Academy and the class it was built to honor. Every edition is meant to preserve one class and one commissioning, rather than offering a single design to every graduate.",
    ],
    craftsmanshipHeading: "Every Detail Chosen With Purpose",
    craftsmanshipParagraphs: [
      "Each commemorative piece begins as a new GLOCK 19X V and is transformed through deep, multi-layer laser engraving, hand finishing, and carefully selected Cerakote finishes. Every color is chosen to complement the artwork while reflecting the character and seagoing heritage of the Coast Guard.",
      "The presentation case receives the same attention. Each case is detailed specifically for the Coast Guard Academy Collection, with elements chosen to reinforce the history and traditions of the Academy. The firearm, finishes, engraving, and case are designed as one complete presentation to honor the graduating and commissioning recipient.",
    ],
    whoHeading: "Built to Honor the Achievement—and Carry It Forward",
    whoParagraphs: [
      "The Coast Guard Academy Collection is created for graduating cadets, families celebrating commissioning, and alumni seeking a lasting connection to their own class. Each piece is designed to be both functional and commemorative—ready for the range today and, with proper care, passed forward for generations.",
      "Because each edition belongs to a specific graduating class, it carries a meaning a general Academy keepsake cannot. It represents the recipient's own class, their years in New London, and their place among the officers who stand the watch before and after them.",
    ],
    faqHeading: "Coast Guard Academy Collection FAQ",
    faqs: [
      {
        question: "What classes are planned for the Coast Guard Academy collection?",
        answer:
          "The Coast Guard Academy collection begins with the Classes of 2028, 2029, and 2030. Each class's page is linked from the collection above, and you can sign up on any class page to be notified when it is released.",
      },
      {
        question: "Are the designs different for each graduating class?",
        answer:
          "Yes. Each class's pistol is intended to be engraved with artwork and symbols specific to that class, rather than a single design shared across all USCGA graduates.",
      },
      {
        question: "How do I get notified when a Coast Guard Academy class is released?",
        answer:
          "Open the page for your class year and use the release notification sign-up. You will receive an email as soon as that class is available to order.",
      },
      {
        question: "Will additional Coast Guard Academy classes be added to this page?",
        answer:
          "Yes. Future classes are added directly to this collection page rather than requiring a separate page, so this remains the permanent place to find every USCGA edition.",
      },
      {
        question: "Does Firstie Firearms ship the pistol directly to my home?",
        answer:
          "No. As with every Firstie Firearms product, the completed pistol ships to a licensed gun dealer (FFL) of your choosing, who completes the transfer to you in compliance with federal and state law.",
      },
    ],
  },
  USMMA: {
    breadcrumbLabel: "Merchant Marine Academy",
    heroHeading: "Merchant Marine Academy Graduation Gifts",
    heroParagraphs: [
      "Firstie Firearms builds made-to-order commemorative pistols for midshipmen graduating from the United States Merchant Marine Academy at Kings Point, with each class receiving its own engraving, finish, and presentation case.",
      "A USMMA education includes time at sea, and graduates go on to serve as licensed officers in the merchant marine, the armed forces, and the wider maritime service. The Classes of 2028, 2029, and 2030 are the first USMMA editions, each designed in collaboration with its own class.",
    ],
    heroImageQuery: "custom engraved GLOCK 19X V pistol USMMA Merchant Marine Academy commemorative on dark tactical background",
    collectionHeading: "Merchant Marine Academy Class Collection",
    whyHeading: "Designed to Mark the Transition from Midshipman to Officer",
    whyParagraphs: [
      "Graduation from the United States Merchant Marine Academy at Kings Point marks the end of four demanding years—including time at sea—and the beginning of a career as a licensed officer in the merchant marine, the armed forces, or the maritime industry. The Firstie Firearms Merchant Marine Academy Collection is built to honor that transition with a piece worthy of the accomplishment.",
      "Each class receives a design created specifically for its own place in Kings Point history. The engraving, finishes, colors, and presentation are considered together so the finished piece reflects both the traditions of the Academy and the identity of the class it represents, marking one class and one extraordinary milestone.",
    ],
    craftsmanshipHeading: "Every Detail Chosen With Purpose",
    craftsmanshipParagraphs: [
      "Each commemorative piece begins as a new GLOCK 19X V and is transformed through deep, multi-layer laser engraving, hand finishing, and carefully selected Cerakote finishes. Every color is hand selected to complement the artwork and reflect the seafaring heritage and traditions of Kings Point.",
      "The presentation case is developed with the same intent. Each case is detailed specifically for the Merchant Marine Academy Collection, with elements chosen to reinforce the history and significance of the Academy. From the pistol to its case, every element is considered as part of a single presentation built to honor the person receiving it.",
    ],
    whoHeading: "Built to Honor the Achievement—and Carry It Forward",
    whoParagraphs: [
      "The Merchant Marine Academy Collection is created for graduating midshipmen, families celebrating graduation, and alumni who want a lasting connection to their own class. Each piece is intended to be both commemorative and functional: a firearm that can be enjoyed at the range today and, with proper care, passed forward as a reminder of what it represents.",
      "Because every edition is tied to a specific graduating class, the collection offers something more personal than a general Kings Point keepsake. It marks the recipient's own class, their years at the Academy and at sea, and their place among the generations of Kings Pointers who came before them.",
    ],
    faqHeading: "Merchant Marine Academy Collection FAQ",
    faqs: [
      {
        question: "What classes are planned for the Merchant Marine Academy collection?",
        answer:
          "The Merchant Marine Academy collection begins with the Classes of 2028, 2029, and 2030. Each class's page is linked from the collection above, and you can sign up on any class page to be notified when it is released.",
      },
      {
        question: "Are the designs different for each graduating class?",
        answer:
          "Yes. Each class's pistol is intended to be engraved with artwork and symbols specific to that class, rather than a single design shared across all USMMA graduates.",
      },
      {
        question: "How do I get notified when a Merchant Marine Academy class is released?",
        answer:
          "Open the page for your class year and use the release notification sign-up. You will receive an email as soon as that class is available to order.",
      },
      {
        question: "Will additional Merchant Marine Academy classes be added to this page?",
        answer:
          "Yes. Future classes are added directly to this collection page rather than requiring a separate page, so this remains the permanent place to find every USMMA edition.",
      },
      {
        question: "Does Firstie Firearms ship the pistol directly to my home?",
        answer:
          "No. As with every Firstie Firearms product, the completed pistol ships to a licensed gun dealer (FFL) of your choosing, who completes the transfer to you in compliance with federal and state law.",
      },
    ],
  },
}
