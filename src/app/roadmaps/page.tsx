import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { roadmaps } from "@/data/roadmaps";

export const metadata: Metadata = {
  title: "Explore All Tech Career Roadmaps | Career Roadmap Hub",
  description: "Browse our complete collection of 100% free, step-by-step career roadmaps for Software Engineering, AI, Data Science, and more.",
};

export default function RoadmapsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
          All Career Roadmaps
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Choose a path below to see the exact skills, tools, and projects you need to land a job.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
        {roadmaps.map((roadmap) => (
          <Link href={`/roadmaps/${roadmap.slug}`} key={roadmap.slug} className="group flex">
            <Card className="w-full transition-shadow hover:shadow-md border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 flex flex-col h-full">
              <CardHeader>
                <CardTitle className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {roadmap.title}
                </CardTitle>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-2">
                  {roadmap.timeToJobReady}
                </p>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1 line-clamp-3">
                  {roadmap.overview}
                </p>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center text-sm font-medium text-gray-900 dark:text-gray-200">
                  <span>View Roadmap &rarr;</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
