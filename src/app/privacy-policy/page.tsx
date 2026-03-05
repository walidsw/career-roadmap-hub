import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Career Roadmap Hub",
  description: "Privacy Policy for Career Roadmap Hub",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
        Privacy Policy
      </h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. Information We Collect</h2>
        <p>
          We do not require you to create an account to use Career Roadmap Hub. We may collect standard analytics 
          and traffic data, including IP addresses, browser types, and usage patterns, to improve our services.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. Cookies and Advertising</h2>
        <p>
          We use Google AdSense to serve advertisements. Google uses cookies to serve ads based on your prior visits 
          to our website or other websites. You can opt-out of personalized advertising by visiting Google&apos;s Ads Settings.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. Data Security</h2>
        <p>
          We implement standard security measures to protect against the loss, misuse, or alteration of standard traffic data 
          under our control. However, no internet transmission is completely secure.
        </p>
      </div>
    </div>
  );
}
