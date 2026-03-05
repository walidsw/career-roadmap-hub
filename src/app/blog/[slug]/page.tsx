import { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogs } from "@/data/blogs";

export async function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogs.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.seoTitle,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = blogs.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Schema.org Article JSON-LD
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: post.publishedAt,
    description: post.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-10 mt-8">
          <article className="w-full lg:w-2/3">
            <header className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 text-xs font-semibold px-2.5 py-0.5 rounded uppercase tracking-wide">
                  {post.category}
                </span>
                <span className="text-gray-500 dark:text-gray-400 text-sm">
                  • {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
                {post.title}
              </h1>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center font-bold text-gray-600 dark:text-gray-300 mr-3">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-200">{post.author}</p>
                </div>
              </div>
            </header>

            <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-blue-600">
               {/* Simulating markdown content rendering */}
               <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n## (.*)/g, '<h2>$1</h2>').replace(/\n- (.*)/g, '<li>$1</li>').replace(/\n/g, '<br/>') }} />
            </div>

          </article>
          
          <aside className="w-full lg:w-1/3">
            <div className="sticky top-24">
              <div className="mt-8 bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                <h3 className="font-bold text-lg mb-4">Subscribe for Updates</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Get the latest career advice and roadmaps directly in your inbox.</p>
                <form className="space-y-2">
                  <input type="email" placeholder="Email address" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-950 text-gray-900 dark:text-white text-sm" />
                  <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md justify-center transition-colors text-sm">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
