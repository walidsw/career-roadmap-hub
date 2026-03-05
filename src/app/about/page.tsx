import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Career Roadmap Hub",
  description: "Learn about our mission to provide free, high-quality tech education and career roadmaps to everyone.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
        About Career Roadmap Hub
      </h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
        <p>
          Welcome to Career Roadmap Hub, the internet&apos;s premier destination for free, structured, and up-to-date
          tech career guidance.
        </p>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4">Our Mission</h2>
        <p>
          We believe that high-quality tech education should be accessible to everyone, regardless of their financial situation. 
          That&apos;s why we have completely eliminated paywalls, subscriptions, and premium tiers from our platform. 
          Everything you see here is 100% free forever.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4">How We Survive</h2>
        <p>
          To maintain our servers and ensure our content remains up-to-date with the fast-moving tech industry, we monetize 
          the site strictly through display advertisements. By simply visiting and using our roadmaps, you are helping us keep 
          this resource free for millions of others worldwide.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4">The Team</h2>
        <p>
          We are a group of senior software engineers, product managers, and data scientists who have navigated the tough 
          interview circuits of Big Tech and established startups. We built the resource we wish we had when we were starting out.
        </p>
      </div>
    </div>
  );
}
