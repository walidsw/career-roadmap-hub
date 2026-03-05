import React from "react";

interface SkillBadgeProps {
  skill: string;
  level?: "beginner" | "intermediate" | "advanced";
}

export function SkillBadge({ skill, level = "beginner" }: SkillBadgeProps) {
  const levelStyles = {
    beginner: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    intermediate: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    advanced: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${levelStyles[level]}`}>
      {skill}
    </span>
  );
}
