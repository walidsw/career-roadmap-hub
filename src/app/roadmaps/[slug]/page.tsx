import { Metadata } from "next";
import { notFound } from "next/navigation";
import { roadmaps } from "@/data/roadmaps";
import { SkillBadge } from "@/components/ui/SkillBadge";

export async function generateStaticParams() {
  return roadmaps.map((roadmap) => ({
    slug: roadmap.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const roadmap = roadmaps.find((r) => r.slug === resolvedParams.slug);
  if (!roadmap) return { title: "Roadmap Not Found" };
  return { title: roadmap.seoTitle, description: roadmap.description };
}

export default async function RoadmapPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const roadmap = roadmaps.find((r) => r.slug === resolvedParams.slug);
  if (!roadmap) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: roadmap.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 dark:from-[#0c1029] dark:via-indigo-950 dark:to-[#060913] text-white py-20 px-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-60"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <span className="inline-block bg-white/10 backdrop-blur-sm text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/10">{roadmap.timeToJobReady} • {roadmap.salaryRange}</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">{roadmap.title} Roadmap</h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">{roadmap.seoTitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content */}
          <div className="w-full lg:w-2/3 space-y-14">

            {/* Overview */}
            <section className="bg-white dark:bg-[#0d1224] p-6 sm:p-8 rounded-2xl border border-gray-200 dark:border-white/5">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{roadmap.overview}</p>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Why is it in demand?</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{roadmap.whyInDemand}</p>
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100 dark:border-white/5">
                <div className="bg-indigo-50 dark:bg-indigo-950/30 p-4 rounded-xl text-center">
                  <span className="block text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold mb-1">Time to Job Ready</span>
                  <span className="font-bold text-lg text-gray-900 dark:text-white">{roadmap.timeToJobReady}</span>
                </div>
                <div className="bg-emerald-50 dark:bg-emerald-950/30 p-4 rounded-xl text-center">
                  <span className="block text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-1">Salary Range</span>
                  <span className="font-bold text-lg text-gray-900 dark:text-white">{roadmap.salaryRange}</span>
                </div>
              </div>
            </section>

            {/* Skills */}
            <section>
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Skills to Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
                  <h3 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-3">🌱 Beginner</h3>
                  <div className="flex flex-wrap gap-2">
                    {roadmap.beginnerSkills.map((skill) => (<SkillBadge key={skill} skill={skill} level="beginner" />))}
                  </div>
                </div>
                <div className="bg-amber-50 dark:bg-amber-950/20 p-5 rounded-2xl border border-amber-100 dark:border-amber-900/30">
                  <h3 className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-3">🔥 Intermediate</h3>
                  <div className="flex flex-wrap gap-2">
                    {roadmap.intermediateSkills.map((skill) => (<SkillBadge key={skill} skill={skill} level="intermediate" />))}
                  </div>
                </div>
                <div className="bg-red-50 dark:bg-red-950/20 p-5 rounded-2xl border border-red-100 dark:border-red-900/30">
                  <h3 className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wider mb-3">🚀 Advanced</h3>
                  <div className="flex flex-wrap gap-2">
                    {roadmap.advancedSkills.map((skill) => (<SkillBadge key={skill} skill={skill} level="advanced" />))}
                  </div>
                </div>
              </div>
            </section>

            {/* Step by Step Timeline */}
            <section>
              <h2 className="text-3xl font-extrabold mb-2 text-gray-900 dark:text-white">Step-by-Step Roadmap</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-10">Follow these steps sequentially to go from zero to job-ready.</p>
              <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900/50 ml-5 space-y-10 pb-4">
                {roadmap.stepByStepStages.map((stage, idx) => (
                  <div key={idx} className="relative pl-10 group">
                    <div className="absolute -left-[1.15rem] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold shadow-[0_0_12px_rgba(79,70,229,0.4)] z-10">
                      {idx + 1}
                    </div>
                    <div className="bg-white dark:bg-[#0d1224] p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-lg hover:shadow-indigo-500/5 dark:hover:border-indigo-500/20 transition-all">
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{stage.title}</h3>
                        {stage.estimatedTime && (
                          <span className="text-xs font-semibold bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full">⏱ {stage.estimatedTime}</span>
                        )}
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">{stage.description}</p>
                      {stage.topics && stage.topics.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">Key Topics</h4>
                          <div className="flex flex-wrap gap-2">
                            {stage.topics.map((topic) => (
                              <span key={topic} className="text-xs bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full border border-gray-200 dark:border-white/10">{topic}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {stage.resources && stage.resources.length > 0 && (
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">Recommended Resources</h4>
                          <ul className="space-y-1">
                            {stage.resources.map((res) => (
                              <li key={res}>
                                <a
                                  href={`https://www.google.com/search?q=${encodeURIComponent(res)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 hover:underline flex items-center gap-2 transition-colors"
                                >
                                  <span className="text-indigo-400">📘</span> {res}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section>
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Portfolio Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roadmap.projects.map((project, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-900/30 hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-lg mb-2 text-indigo-700 dark:text-indigo-400">{project.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{project.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {roadmap.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white dark:bg-[#0d1224] p-6 rounded-2xl border border-gray-200 dark:border-white/5">
                    <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">{faq.question}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Sticky Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white dark:bg-[#0d1224] p-6 rounded-2xl border border-gray-200 dark:border-white/5">
                <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">🛠 Essential Tools</h3>
                <ul className="space-y-2.5">
                  {roadmap.tools.map((tool) => (
                    <li key={tool} className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3 shadow-[0_0_6px_rgba(79,70,229,0.5)]"></span>
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white dark:bg-[#0d1224] p-6 rounded-2xl border border-gray-200 dark:border-white/5">
                <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">🏆 Top Certifications</h3>
                <ul className="space-y-2.5">
                  {roadmap.certifications.map((cert) => (
                    <li key={cert} className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 shadow-[0_0_6px_rgba(16,185,129,0.5)]"></span>
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white dark:bg-[#0d1224] p-6 rounded-2xl border border-gray-200 dark:border-white/5">
                <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">💬 Interview Topics</h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  {roadmap.interviewTopics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2"><span className="text-amber-500 mt-0.5">▸</span> {topic}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
