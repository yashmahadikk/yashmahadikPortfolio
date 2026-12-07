import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import LaneBasketQuickCommerce from "@/components/case-studies/lane-basket-quick-commerce"

export const metadata: Metadata = {
  title: "LaneBasket: Designing a Mumbai quick-commerce service from shelf to doorstep | Yash Mahadik",
  description:
    "An interactive fictional product-management case study about grocery delivery promises, inventory, rider supply, fulfillment and unit economics in Malad, Mumbai.",
  openGraph: {
    title: "LaneBasket: Designing a Mumbai quick-commerce service from shelf to doorstep",
    description:
      "A continuous decision case on the service promise, store operations, delivery capacity and customer trust.",
    images: ["/case-studies/lane-basket-quick-commerce-cover.png"],
    type: "article",
  },
}

export default function LaneBasketQuickCommercePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-4 lg:pt-24">
        <LaneBasketQuickCommerce />
      </main>
      <Footer />
    </div>
  )
}
