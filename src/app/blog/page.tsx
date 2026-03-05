import { Metadata } from "next";
import Link from "next/link";
import { blogs } from "@/data/blogs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Career Advice & Tech Insights Blog | Career Roadmap Hub",
  description: "Read the latest guides, salary reports, and tech career advice to help you land your dream job in 2026.",
};

export default function BlogHome() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
          Tech Career Insights
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Actionable advice, salary guides, and industry trends.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {blogs.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.slug} className="group">
            <Card className="h-full transition-shadow hover:shadow-md border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>
                <CardTitle className="text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-1">
                  {post.description}
                </p>
                <div className="flex items-center mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-sm font-bold mr-3">
                    {post.author.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-300">
                    {post.author}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
