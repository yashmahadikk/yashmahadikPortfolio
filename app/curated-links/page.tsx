import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Curated Links | Yash Mahadik",
  description: "Interesting resources and things I find valuable.",
};

export default async function CuratedLinksPage() {
  const supabase = await createClient();

  const { data: links } = await supabase
    .from("curated_links")
    .select("*")
    .order("order_position", { ascending: true });

  // Group by category
  const linksByCategory: { [key: string]: typeof links } = {};
  links?.forEach((link) => {
    const category = link.category || "General";
    if (!linksByCategory[category]) {
      linksByCategory[category] = [];
    }
    linksByCategory[category].push(link);
  });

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
                <h1 className="text-2xl font-serif font-semibold text-foreground sm:text-3xl md:font-sans md:text-5xl">Curated Links</h1>
              </div>
              <p className="ml-[3.25rem] text-base leading-relaxed text-muted-foreground md:text-lg">
                Interesting resources and things I find valuable.
              </p>
            </header>

            {/* Links by Category */}
            {links && links.length > 0 ? (
              <div className="flex flex-col gap-6 md:gap-12">
                {Object.entries(linksByCategory).map(([category, categoryLinks]) => (
                  <div key={category}>
                    <h2 className="text-2xl font-semibold text-foreground mb-6">
                      {category}
                    </h2>
                    <div className="grid gap-4">
                      {categoryLinks.map((link) => (
                        <a
                          key={link.id}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-lg border border-border p-4 hover:border-primary hover:bg-card/50 transition-colors group md:p-6"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                                {link.title}
                              </h3>
                              {link.description && (
                                <p className="text-sm text-muted-foreground">
                                  {link.description}
                                </p>
                              )}
                              <p className="text-xs text-muted-foreground mt-2">
                                {new URL(link.url).hostname}
                              </p>
                            </div>
                            <ExternalLink size={18} className="text-primary flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No curated links added yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
