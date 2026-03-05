import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Career Roadmap Hub",
  description: "Terms of Service for Career Roadmap Hub",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
        Terms of Service
      </h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. Acceptance of Terms</h2>
        <p>
          By accessing and using Career Roadmap Hub, you accept and agree to be bound by the terms and provisions of this agreement.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. Use of Content</h2>
        <p>
          All roadmaps, blog posts, and text content on this website are provided for free educational purposes. 
          You may not copy, scrape, or resell the content on this site without explicit written permission.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. Disclaimer</h2>
        <p>
          The information provided on this website is for general informational purposes only. We make no representations 
          or warranties of any kind regarding the completeness, accuracy, or suitability of the information. Using this 
          site does not guarantee you will get a job or achieve a specific salary.
        </p>
      </div>
    </div>
  );
}
