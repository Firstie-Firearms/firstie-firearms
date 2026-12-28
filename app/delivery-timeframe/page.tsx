import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { PolicyPage } from "@/components/policy-page"
import { policies } from "@/lib/policy-content"

export const metadata: Metadata = { title: { absolute: "Production Schedule & Delivery Estimates | Firstie Firearms" }, description: "Production schedule and delivery estimates for made-to-order Firstie Firearms commemorative pistols, from order placement through shipment to your FFL." }
export default function DeliveryTimeframePage() { return <><PolicyPage policy={policies["delivery-timeframe"]} /><Footer /></> }
