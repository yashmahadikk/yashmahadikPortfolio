import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Certificates & Achievements | Yash Mahadik",
  description: "A curated list of certificates and achievements.",
};

export default async function CertificatesPage() {
  const supabase = await createClient();

  const { data: certificates } = await supabase
    .from("certificates")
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
                <h1 className="text-xl font-serif font-semibold text-foreground sm:text-3xl md:font-sans md:text-5xl">Certificates & Achievements</h1>
              </div>
              <p className="ml-[3.25rem] text-base leading-relaxed text-muted-foreground md:text-lg">
                A curated list of certifications and recognitions.
              </p>
            </header>

            {/* Certificates Grid */}
            {certificates && certificates.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2 md:gap-6">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col gap-3 border border-border rounded-lg p-4 hover:border-primary transition-colors hover:bg-card/50 md:p-6"
                  >
                    <h2 className="text-xl font-semibold text-foreground">
                      {cert.title}
                    </h2>
                    <p className="text-sm text-primary font-medium">
                      {cert.issuer}
                    </p>
                    {cert.date_issued && (
                      <p className="text-xs text-muted-foreground">
                        {new Date(cert.date_issued).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                        })}
                      </p>
                    )}
                    {cert.credential_url && (
                      <Link
                        href={cert.credential_url}
                        target="_blank"
                        className="text-primary hover:text-primary/80 text-sm font-medium inline-flex items-center gap-2 pt-2"
                      >
                        View Certificate
                        <ExternalLink size={14} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No certificates added yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
