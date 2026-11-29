import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Tools & Software | Yash Mahadik",
  description: "Tools and software I use daily.",
};

export default async function ToolsPage() {
  const supabase = await createClient();

  const { data: tools } = await supabase
    .from("tools_software")
    .select("*")
    .order("order_position", { ascending: true });

  // Group tools by category
  const toolsByCategory: { [key: string]: typeof tools } = {};
  tools?.forEach((tool) => {
    if (!toolsByCategory[tool.category]) {
      toolsByCategory[tool.category] = [];
    }
    toolsByCategory[tool.category].push(tool);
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
                <h1 className="text-2xl font-serif font-semibold text-foreground sm:text-3xl md:font-sans md:text-5xl">Tools & Software</h1>
              </div>
              <p className="ml-[3.25rem] text-base leading-relaxed text-muted-foreground md:text-lg">
                Technologies and tools I use daily to build and create.
              </p>
            </header>

            {/* Tools by Category */}
            {tools && tools.length > 0 ? (
              <div className="flex flex-col gap-6 md:gap-12">
                {Object.entries(toolsByCategory).map(([category, categoryTools]) => (
                  <div key={category}>
                    <h2 className="text-2xl font-semibold text-foreground mb-6">
                      {category}
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      {categoryTools.map((tool) => (
                        <div
                          key={tool.id}
                          className="border border-border rounded-lg p-4 hover:border-primary transition-colors hover:bg-card/50"
                        >
                          <h3 className="font-semibold text-foreground mb-1">
                            {tool.name}
                          </h3>
                          {tool.description && (
                            <p className="text-sm text-muted-foreground">
                              {tool.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No tools added yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
