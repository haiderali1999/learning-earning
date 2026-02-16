"use client";

import Link from "next/link";
import { useQuizProgress } from "@/app/hooks/useQuizProgress";
import { useState, useMemo } from "react";

interface Lesson {
  id: number;
  title: string;
  description: string;
  href: string;
  duration: string;
  category: "fundamentals" | "react" | "react-advanced" | "nextjs" | "nextjs-advanced" | "nodejs" | "testing" | "advanced";
  lessonId: string;
}

const lessons: Lesson[] = [
  // TypeScript Fundamentals (1-5)
  {
    id: 1,
    title: "Why TypeScript? The Real Power",
    description: "Understand why TypeScript is not optional anymore. Real-world problems it solves instantly.",
    href: "/lessons/why-typescript",
    duration: "5 min",
    category: "fundamentals",
    lessonId: "why-typescript"
  },
  {
    id: 2,
    title: "Type Annotations & Type Inference",
    description: "Master the foundation. Learn when to annotate and when to let TypeScript infer.",
    href: "/lessons/type-annotations",
    duration: "10 min",
    category: "fundamentals",
    lessonId: "type-annotations"
  },
  {
    id: 3,
    title: "Interfaces vs Types - The Truth",
    description: "Stop the confusion. Learn the real differences and when to use each.",
    href: "/lessons/interfaces-vs-types",
    duration: "8 min",
    category: "fundamentals",
    lessonId: "interfaces-vs-types"
  },
  {
    id: 4,
    title: "Generics - Write Reusable Code",
    description: "The most powerful TypeScript feature. Master it and write code like a pro.",
    href: "/lessons/generics",
    duration: "15 min",
    category: "fundamentals",
    lessonId: "generics"
  },
  {
    id: 5,
    title: "Union & Intersection Types",
    description: "Combine types like a boss. Handle complex data structures with confidence.",
    href: "/lessons/union-intersection",
    duration: "10 min",
    category: "fundamentals",
    lessonId: "union-intersection"
  },
  
  // React Basics (6-7)
  {
    id: 6,
    title: "TypeScript with React Components",
    description: "Type your React components properly. Props, state, events - all covered.",
    href: "/lessons/react-components",
    duration: "12 min",
    category: "react",
    lessonId: "react-components"
  },
  {
    id: 7,
    title: "React Hooks with TypeScript",
    description: "useState, useEffect, useRef, custom hooks - type them all correctly.",
    href: "/lessons/react-hooks",
    duration: "15 min",
    category: "react",
    lessonId: "react-hooks"
  },
  
  // Next.js Basics (8)
  {
    id: 8,
    title: "Next.js 13+ with TypeScript",
    description: "Server Components, API routes, and everything Next.js with proper types.",
    href: "/lessons/nextjs-typescript",
    duration: "20 min",
    category: "nextjs",
    lessonId: "nextjs-typescript"
  },
  
  // Node.js (9)
  {
    id: 9,
    title: "Node.js Backend with TypeScript",
    description: "Build type-safe APIs with Express, Prisma, and modern Node.js patterns.",
    href: "/lessons/nodejs-typescript",
    duration: "18 min",
    category: "nodejs",
    lessonId: "nodejs-typescript"
  },
  
  // Advanced TypeScript (10)
  {
    id: 10,
    title: "Advanced TypeScript Patterns",
    description: "Master utility types, mapped types, conditional types, and advanced patterns.",
    href: "/lessons/advanced-types",
    duration: "20 min",
    category: "advanced",
    lessonId: "advanced-types"
  },
  
  // Next.js Advanced (11-13)
  {
    id: 11,
    title: "Next.js Server Actions",
    description: "Master Server Actions - the game-changing feature for server-client communication.",
    href: "/lessons/nextjs-server-actions",
    duration: "25 min",
    category: "nextjs-advanced",
    lessonId: "nextjs-server-actions"
  },
  {
    id: 12,
    title: "Next.js Middleware & Edge Runtime",
    description: "Control request flow with middleware running on the Edge.",
    href: "/lessons/nextjs-middleware",
    duration: "20 min",
    category: "nextjs-advanced",
    lessonId: "nextjs-middleware"
  },
  {
    id: 13,
    title: "Next.js Route Handlers & API Routes",
    description: "Build type-safe REST APIs with Route Handlers.",
    href: "/lessons/nextjs-route-handlers",
    duration: "22 min",
    category: "nextjs-advanced",
    lessonId: "nextjs-route-handlers"
  },
  
  // React Advanced (14)
  {
    id: 14,
    title: "React Context & State Management",
    description: "Master Context API and modern state management with TypeScript.",
    href: "/lessons/react-context-state",
    duration: "25 min",
    category: "react-advanced",
    lessonId: "react-context-state"
  },
  
  // Testing (15)
  {
    id: 15,
    title: "Testing React with Jest & Testing Library",
    description: "Write type-safe, reliable tests for your React components.",
    href: "/lessons/testing-react-basics",
    duration: "30 min",
    category: "testing",
    lessonId: "testing-react-basics"
  }
];

const categoryColors: Record<string, string> = {
  fundamentals: "bg-blue-100 text-blue-800",
  react: "bg-cyan-100 text-cyan-800",
  "react-advanced": "bg-teal-100 text-teal-800",
  nextjs: "bg-purple-100 text-purple-800",
  "nextjs-advanced": "bg-indigo-100 text-indigo-800",
  nodejs: "bg-green-100 text-green-800",
  testing: "bg-emerald-100 text-emerald-800",
  advanced: "bg-orange-100 text-orange-800",
};

const categoryNames: Record<string, string> = {
  fundamentals: "TypeScript Fundamentals",
  react: "React Basics",
  "react-advanced": "React Advanced",
  nextjs: "Next.js Basics",
  "nextjs-advanced": "Next.js Advanced",
  nodejs: "Node.js",
  testing: "Testing",
  advanced: "Advanced TypeScript",
};

export default function HomePage() {
  const { getLessonProgress, getOverallStats, isLoaded } = useQuizProgress();
  const stats = getOverallStats();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Category filter options with proper order
  const categoryFilters = [
    { key: "all", label: "All Lessons", color: "bg-gray-100 text-gray-800 hover:bg-gray-200" },
    { key: "fundamentals", label: "TypeScript", color: categoryColors.fundamentals },
    { key: "react", label: "React Basics", color: categoryColors.react },
    { key: "react-advanced", label: "React Advanced", color: categoryColors["react-advanced"] },
    { key: "nextjs", label: "Next.js Basics", color: categoryColors.nextjs },
    { key: "nextjs-advanced", label: "Next.js Advanced", color: categoryColors["nextjs-advanced"] },
    { key: "nodejs", label: "Node.js", color: categoryColors.nodejs },
    { key: "testing", label: "Testing", color: categoryColors.testing },
    { key: "advanced", label: "Advanced TypeScript", color: categoryColors.advanced },
  ];

  // Filter lessons based on selected category
  const filteredLessons = useMemo(() => {
    if (selectedCategory === "all") return lessons;
    return lessons.filter(lesson => lesson.category === selectedCategory);
  }, [selectedCategory]);

  // Calculate total time for filtered lessons
  const totalTime = useMemo(() => {
    const totalMinutes = filteredLessons.reduce((acc, lesson) => {
      const minutes = parseInt(lesson.duration.replace(/\D/g, ''));
      return acc + minutes;
    }, 0);
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours > 0) {
      return mins > 0 ? `~${hours}h ${mins}m` : `~${hours}h`;
    }
    return `${mins} min`;
  }, [filteredLessons]);

  // Calculate completed count for filtered lessons
  const filteredCompletedCount = useMemo(() => {
    return filteredLessons.filter(lesson => {
      const progress = getLessonProgress(lesson.lessonId);
      return progress?.completed;
    }).length;
  }, [filteredLessons, getLessonProgress]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h1 className="text-5xl font-bold mb-4">
            TypeScript Mastery
          </h1>
          <p className="text-xl mb-2 text-blue-100">
            For React, Next.js & Node.js Developers
          </p>
          <p className="text-lg text-blue-200 max-w-3xl">
            Learn TypeScript the right way. No fluff, no confusion. Just practical knowledge 
            that you&apos;ll use every single day. Designed for developers who want to master TypeScript quickly.
          </p>
          <div className="mt-8 flex gap-4 items-center flex-wrap">
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <div className="text-3xl font-bold">{filteredLessons.length}</div>
              <div className="text-sm text-blue-200">Lessons</div>
            </div>
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <div className="text-3xl font-bold">{totalTime}</div>
              <div className="text-sm text-blue-200">Total Time</div>
            </div>
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <div className="text-3xl font-bold">8</div>
              <div className="text-sm text-blue-200">Categories</div>
            </div>
            
            {/* Progress Stats */}
            {isLoaded && stats.completedCount > 0 && (
              <>
                <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
                  <div className="text-3xl font-bold">{filteredCompletedCount}/{filteredLessons.length}</div>
                  <div className="text-sm text-blue-200">Complete</div>
                </div>
                {stats.averageScore > 0 && (
                  <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
                    <div className="text-3xl font-bold">{stats.averageScore}%</div>
                    <div className="text-sm text-blue-200">Avg Score</div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Complete Learning Path</h2>
          <p className="text-gray-600">
            {selectedCategory === "all" 
              ? "15 comprehensive lessons organized by topic. Master TypeScript, React, Next.js, Testing, and more!"
              : `Showing ${filteredLessons.length} ${filteredLessons.length === 1 ? 'lesson' : 'lessons'} in ${categoryFilters.find(c => c.key === selectedCategory)?.label}`
            }
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8 pb-6 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">Filter by Category:</h3>
          <div className="flex flex-wrap gap-3">
            {categoryFilters.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                  selectedCategory === category.key
                    ? `${category.color} ring-2 ring-offset-2 ring-blue-500 scale-105`
                    : `${category.color} opacity-60 hover:opacity-100`
                }`}
              >
                {category.label}
                {category.key !== "all" && (
                  <span className="ml-2 opacity-70">
                    ({lessons.filter(l => l.category === category.key).length})
                  </span>
                )}
                {category.key === "all" && (
                  <span className="ml-2 opacity-70">
                    ({lessons.length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Group lessons by category */}
        {Object.entries(
          filteredLessons.reduce((acc, lesson) => {
            if (!acc[lesson.category]) acc[lesson.category] = [];
            acc[lesson.category].push(lesson);
            return acc;
          }, {} as Record<string, Lesson[]>)
        ).map(([category, categoryLessons]) => (
          <div key={category} className="mb-12">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className={`px-4 py-1 rounded-lg ${categoryColors[category]}`}>
                {categoryNames[category]}
              </span>
              <span className="text-gray-400 text-lg">
                {categoryLessons.length} {categoryLessons.length === 1 ? 'lesson' : 'lessons'}
              </span>
            </h3>
            
            <div className="grid gap-6 md:grid-cols-2">
              {categoryLessons.map((lesson) => {
                const progress = getLessonProgress(lesson.lessonId);
                
                return (
                  <Link 
                    key={lesson.id} 
                    href={lesson.href}
                    className="lesson-card group relative"
                  >
                    {/* Completion Badge */}
                    {progress?.completed && (
                      <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg z-10 shadow-lg">
                        ✓
                      </div>
                    )}
                    
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-sm font-bold text-gray-400">
                        Lesson {lesson.id}
                      </span>
                      <span className="text-sm text-gray-500">{lesson.duration}</span>
                    </div>
                    
                    <h4 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                      {lesson.title}
                    </h4>
                    
                    <p className="text-gray-600 text-sm">
                      {lesson.description}
                    </p>
                    
                    {/* Progress Info */}
                    {progress?.completed && (
                      <div className="mt-3 flex items-center gap-3 text-sm">
                        <span className="text-green-600 font-semibold">
                          Best: {progress.percentage}%
                        </span>
                        <span className="text-gray-500">
                          {progress.attemptCount} {progress.attemptCount === 1 ? 'attempt' : 'attempts'}
                        </span>
                      </div>
                    )}
                    
                    <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm">
                      {progress?.completed ? 'Review Lesson' : 'Start Learning'}
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Quick Tips */}
        <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
          <h3 className="text-xl font-bold mb-3 text-orange-900">💡 How to Use This Guide</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="font-bold mr-2">1.</span>
              <span>Read each lesson carefully - every word is chosen to make you remember</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">2.</span>
              <span>Type the code examples yourself - muscle memory is real</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">3.</span>
              <span>Complete the quiz at the end of each lesson to test your understanding</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">4.</span>
              <span>Apply immediately in your projects - theory + practice = mastery</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">5.</span>
              <span>Revisit lessons when confused - this is your reference forever</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
