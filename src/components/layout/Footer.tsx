import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                C
              </div>
              <span className="font-bold text-lg tracking-tight text-gray-900 dark:text-white">
                Career Roadmap Hub
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
              100% free step-by-step career roadmaps to help you land your dream tech job in 2026. No subscriptions, just guidance.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Roadmaps</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/roadmaps/software-engineer" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Software Engineer</Link></li>
              <li><Link href="/roadmaps/ai-engineer" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">AI Engineer</Link></li>
              <li><Link href="/roadmaps/data-scientist" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Data Scientist</Link></li>
              <li><Link href="/roadmaps" className="text-blue-600 hover:underline">View All 20 Roadmaps &rarr;</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Blog</Link></li>
              <li><Link href="/categories" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Categories</Link></li>
              <li><Link href="/about" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy-policy" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {currentYear} Career Roadmap Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
