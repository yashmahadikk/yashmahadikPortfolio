import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reimagining the Indian Home Loan: A Principal-First Repayment Model | Yash Mahadik",
  description:
    "An independent product management case study exploring a principal-first repayment model for Indian home loans.",
}

export default function PrincipalFirstLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}
