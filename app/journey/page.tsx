import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "My Journey | Yash Mahadik",
  description: "Overview of my learning and career journey.",
};

export default async function JourneyPage() {
  const supabase = await createClient();

  const { data: journeys } = await supabase
    .from("my_journey")
    .select("*")
    .order("order_position", { ascending: true });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-1">
        <section className="px-4 py-6 md:px-6 md:py-24 md:pt-32">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8">
              <div className="flex items-center gap-2">
                <Link href="/blog" aria-label="Back to blog" className="inline-flex size-11 shrink-0 items-center justify-center rounded text-primary transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <ArrowLeft aria-hidden="true" size={18} />
                </Link>
                <h1 className="text-2xl font-serif font-semibold text-foreground sm:text-3xl md:font-sans md:text-5xl">My Journey</h1>
              </div>
              <p className="ml-[3.25rem] text-base leading-relaxed text-muted-foreground md:text-lg">
                Overview of my learning and career evolution.
              </p>
            </header>

            {/* Journey Content */}
            {journeys && journeys.length > 0 ? (
              <div className="flex flex-col gap-6 md:gap-12">
                {journeys.map((journey) => (
                  <div key={journey.id} className="border border-border rounded-lg p-4 hover:border-primary transition-colors md:p-8">
                    <h2 className="text-2xl font-serif text-foreground mb-4">
                      {journey.title}
                    </h2>
                    <p className="text-sm text-primary font-semibold mb-4">
                      {journey.description}
                    </p>
                    <div className="prose prose-invert max-w-none">
                      <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                        {journey.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No journey entries added yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
