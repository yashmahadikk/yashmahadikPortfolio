import type { Metadata } from "next"
import RapidoAccessiblePickupStudy from "@/components/case-studies/rapido-accessible-pickup"

export const metadata: Metadata = {
  title: "Rapido Accessible Pickup | Yash Mahadik",
  description: "An independent accessible-pickup case study for clear meeting points and safer rider-captain coordination.",
}

export default function RapidoAccessiblePickupPage() {
  return <RapidoAccessiblePickupStudy />
}
