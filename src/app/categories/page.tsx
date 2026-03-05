import { Metadata } from "next";
import Link from "next/link";
import { roadmaps } from "@/data/roadmaps";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Career Categories | Career Roadmap Hub",
  description: "Browse all career roadmaps by category including Software Engineering, Data, Cloud, and Design.",
};

export default function CategoriesPage() {
  // Simple bucketing for demonstration
  const categories = [
    { name: "Software Development", slugs: ["software-engineer", "full-stack-developer", "backend-developer", "frontend-developer", "mobile-app-developer", "game-developer", "blockchain-developer"] },
    { name: "Data & AI", slugs: ["ai-engineer", "data-scientist", "data-analyst", "machine-learning-engineer"] },
    { name: "Infrastructure & Security", slugs: ["cybersecurity-specialist", "cloud-engineer", "devops-engineer", "network-engineer"] },
    { name: "Product & Design", slugs: ["product-manager", "ui-ux-designer"] },
    { name: "Business & Marketing", slugs: ["digital-marketer", "business-analyst", "financial-analyst"] }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
          Career Categories
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Not sure where to start? Browse our roadmaps by industry category to find your perfect fit.
        </p>
      </div>

      <div className="space-y-16 mt-12">
        {categories.map((category) => {
          const catRoadmaps = roadmaps.filter(r => category.slugs.includes(r.slug));
          
          if (catRoadmaps.length === 0) return null;

          return (
            <section key={category.name}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-800 pb-2">
                {category.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {catRoadmaps.map((roadmap) => (
                  <Link href={`/roadmaps/${roadmap.slug}`} key={roadmap.slug} className="group flex">
                    <Card className="w-full transition-shadow hover:shadow-md border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 flex flex-col h-full bg-white dark:bg-gray-950">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {roadmap.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {roadmap.overview}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
