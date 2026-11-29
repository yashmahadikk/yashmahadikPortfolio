import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!post) {
    return {
      title: "Post Not Found",
      description: "This blog post could not be found.",
    };
  }

  return {
    title: `${post.title} | Yash Mahadik`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: post, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Back Link */}
      <section className="mx-auto hidden max-w-3xl px-6 pt-24 md:block">
        <Link 
          href="/blog"
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-12"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to blog
        </Link>
      </section>

      {/* Article Header */}
      <section className="mx-auto mb-8 max-w-3xl px-4 pt-6 md:mb-12 md:px-6 md:pt-0">
        <div className="mb-8">
          <p className="text-xs text-muted-foreground mb-4">
            {new Date(post.published_date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <div className="mb-3 flex items-center gap-2">
            <Link href="/blog" aria-label="Back to blog" className="inline-flex size-11 shrink-0 items-center justify-center rounded text-primary transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden">
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
            <h1 className="text-balance font-serif text-3xl text-foreground md:text-5xl">
              {post.title}
            </h1>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            {post.excerpt}
          </p>
        </div>

        {/* Article Content */}
        <article className="prose prose-invert max-w-none">
          <div className="whitespace-pre-wrap text-base leading-relaxed text-foreground">
            {post.content}
          </div>
        </article>
      </section>

      {/* Back Link Bottom */}
      <section className="py-12 px-6 max-w-3xl mx-auto border-t border-border">
        <Link 
          href="/blog"
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to all posts
        </Link>
      </section>
    </main>
  );
}
