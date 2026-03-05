import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { roadmaps } from "@/data/roadmaps";

export default function Home() {
  const featuredRoadmaps = roadmaps.slice(0, 6); // Grab the first 6

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white dark:from-[#0a0f1c] dark:to-background px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            Land Your Dream Tech Job with <span className="text-blue-600 dark:text-indigo-400">Free, Step-by-Step</span> Roadmaps
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            100% free, highly structured career guides for Software Engineering, AI, Data Science, and Design. No paywalls, no subscriptions—just the skills you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/roadmaps">
              <Button size="lg" className="w-full sm:w-auto text-base">
                Explore All Roadmaps
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base">
                Browse by Category
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Roadmaps Section */}
      <section className="w-full py-16 px-4 bg-white dark:bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Most Popular Career Paths</h2>
            <p className="text-gray-600 dark:text-gray-400">Discover what you need to learn to get hired in 2026.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRoadmaps.map((roadmap) => (
              <Link href={`/roadmaps/${roadmap.slug}`} key={roadmap.slug} className="group flex">
                <Card className="w-full transition-all hover:shadow-lg hover:shadow-indigo-500/10 border-gray-200 dark:border-white/5 hover:border-blue-300 dark:hover:border-indigo-500/50 flex flex-col h-full bg-white dark:bg-card">
                  <CardHeader>
                    <CardTitle className="group-hover:text-blue-600 dark:group-hover:text-indigo-400 transition-colors">
                      {roadmap.title}
                    </CardTitle>
                    <p className="text-sm font-medium text-blue-600 dark:text-indigo-400 mt-2">
                      {roadmap.timeToJobReady}
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1">
                      {roadmap.overview}
                    </p>
                    <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center text-sm font-medium text-gray-900 dark:text-gray-200">
                      <span className="group-hover:text-indigo-400 transition-colors">View Roadmap &rarr;</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/roadmaps">
              <Button variant="secondary" size="lg">
                View All 20+ Career Roadmaps
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Use Us Section */}
      <section className="w-full py-20 px-4 bg-blue-50 dark:bg-[#080c17]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Why Use Career Roadmap Hub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-card p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 mx-auto w-full transition-transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-4 mx-auto text-2xl shadow-[0_0_15px_rgba(79,70,229,0.15)]">
                💰
              </div>
              <h3 className="font-semibold text-lg mb-2">100% Free</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">No paywalls, subscriptions, or premium tiers. Education should be accessible.</p>
            </div>
            <div className="bg-white dark:bg-card p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 mx-auto w-full transition-transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-green-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mb-4 mx-auto text-2xl shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                🗺️
              </div>
              <h3 className="font-semibold text-lg mb-2">Structured Path</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Stop guessing what to learn next. We break it down into easy-to-follow steps.</p>
            </div>
            <div className="bg-white dark:bg-card p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 mx-auto w-full transition-transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4 mx-auto text-2xl shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                ⚡
              </div>
              <h3 className="font-semibold text-lg mb-2">Up-To-Date</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Our roadmaps focus on the exact tools and skills companies are hiring for right now.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
