export interface Skill {
  name: string;
}

export interface Tool {
  name: string;
  icon?: string;
  url?: string;
}

export interface Stage {
  title: string;
  description: string;
  topics?: string[];
  resources?: string[];
  estimatedTime?: string;
}

export interface Project {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Roadmap {
  title: string;
  slug: string;
  seoTitle: string;
  description: string;
  overview: string;
  whyInDemand: string;
  beginnerSkills: string[];
  intermediateSkills: string[];
  advancedSkills: string[];
  tools: string[];
  stepByStepStages: Stage[];
  projects: Project[];
  certifications: string[];
  timeToJobReady: string;
  salaryRange: string;
  interviewTopics: string[];
  faqs: FAQ[];
}

export interface BlogPost {
  title: string;
  slug: string;
  seoTitle: string;
  description: string;
  content: string; // Could be HTML or Markdown
  publishedAt: string;
  author: string;
  category: string;
}
