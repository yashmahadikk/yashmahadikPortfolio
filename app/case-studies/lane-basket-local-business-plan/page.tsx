import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import LaneBasketLocalBusinessPlan from "@/components/case-studies/lane-basket-local-business-plan"

export const metadata: Metadata = {
  title: "LaneBasket Local: a kirana delivery business plan | Yash Mahadik",
  description:
    "A fictional, assumption-led business plan for testing a paid independent-grocer delivery service in Malad East, Mumbai.",
  openGraph: {
    title: "LaneBasket Local: a kirana delivery business plan",
    description:
      "A 90-day paid pilot plan, shop economics and editable monthly operating model for a local grocery delivery venture.",
    images: ["/case-studies/lane-basket-local-plan-cover.png"],
    type: "article",
  },
}

export default function LaneBasketLocalBusinessPlanPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-4 lg:pt-24">
        <LaneBasketLocalBusinessPlan />
      </main>
      <Footer />
    </div>
  )
}
