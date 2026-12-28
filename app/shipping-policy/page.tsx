import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { PolicyPage } from "@/components/policy-page"
import { policies } from "@/lib/policy-content"

export const metadata: Metadata = { title: { absolute: "Shipping Policy | Firstie Firearms" }, description: "How Firstie Firearms ships commemorative pistols to a licensed FFL dealer for lawful transfer, plus what to do if a shipment arrives damaged." }
export default function ShippingPolicyPage() { return <><PolicyPage policy={policies["shipping-policy"]} /><Footer /></> }
