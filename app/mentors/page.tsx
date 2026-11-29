import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Mentors & People | Yash Mahadik",
  description: "The people who shaped my journey.",
};

export default async function MentorsPage() {
  const supabase = await createClient();

  const { data: mentors } = await supabase
    .from("mentors")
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
                <h1 className="text-2xl font-serif font-semibold text-foreground sm:text-3xl md:font-sans md:text-5xl">Mentors & People</h1>
              </div>
              <p className="ml-[3.25rem] text-base leading-relaxed text-muted-foreground md:text-lg">
                The people who shaped my journey and continue to inspire me.
              </p>
            </header>

            {/* Mentors Grid */}
            {mentors && mentors.length > 0 ? (
              <div className="grid gap-4 md:gap-8">
                {mentors.map((mentor) => (
                  <div
                    key={mentor.id}
                    className="border border-border rounded-lg p-4 hover:border-primary transition-colors hover:bg-card/50 md:p-6"
                  >
                    <div className="flex flex-col gap-2">
                      <h2 className="text-2xl font-serif text-foreground">
                        {mentor.name}
                      </h2>
                      <p className="text-sm text-primary font-semibold">
                        {mentor.title}
                        {mentor.company && ` at ${mentor.company}`}
                      </p>
                      <p className="text-muted-foreground pt-2">
                        {mentor.what_taught}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No mentors added yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
