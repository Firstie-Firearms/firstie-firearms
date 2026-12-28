import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { PolicyPage } from "@/components/policy-page"
import { policies } from "@/lib/policy-content"

export const metadata: Metadata = { title: { absolute: "Refunds & Cancellations | Firstie Firearms" }, description: "Refund and cancellation terms for custom and commemorative Firstie Firearms pistols, including the 24-hour cancellation window and FFL transfer rules." }
export default function RefundPolicyPage() { return <><PolicyPage policy={policies["refund-policy"]} /><Footer /></> }
