export type Academy = "USNA" | "USMA" | "USAFA" | "USCGA" | "USMMA"

export interface AcademyColors {
  primary: string
  secondary: string
}

export const academyColors: Record<Academy, AcademyColors> = {
  USNA: { primary: "#002147", secondary: "#C5B358" },
  USMA: { primary: "#000000", secondary: "#D3BC8D" },
  USAFA: { primary: "#00308F", secondary: "#B2B4B2" },
  USCGA: { primary: "#003366", secondary: "#C8102E" },
  USMMA: { primary: "#002B5C", secondary: "#A6192E" },
}

export const academyNames: Record<Academy, string> = {
  USNA: "United States Naval Academy",
  USMA: "United States Military Academy",
  USAFA: "United States Air Force Academy",
  USCGA: "United States Coast Guard Academy",
  USMMA: "United States Merchant Marine Academy",
}
