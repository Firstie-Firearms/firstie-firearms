import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { PolicyPage } from "@/components/policy-page"
import { policies } from "@/lib/policy-content"

export const metadata: Metadata = { title: { absolute: "Terms & Conditions | Firstie Firearms" }, description: "Terms governing purchases from Firstie Firearms LLC, including legal eligibility, required FFL transfers, and accuracy of order information." }
export default function TermsPage() { return <><PolicyPage policy={policies["terms-and-conditions"]} /><Footer /></> }
