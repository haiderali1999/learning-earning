import Link from "next/link";
import { ReactNode } from "react";

interface LessonLayoutProps {
  title: string;
  description: string;
  duration: string;
  category: string;
  children: ReactNode;
  prevLesson?: { title: string; href: string };
  nextLesson?: { title: string; href: string };
}

export default function LessonLayout({
  title,
  description,
  duration,
  category,
  children,
  prevLesson,
  nextLesson,
}: LessonLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Lessons
          </Link>
        </div>
      </div>

      {/* Lesson Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold">
              {category.toUpperCase()}
            </span>
            <span className="text-blue-100">•</span>
            <span className="text-blue-100">{duration}</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">{title}</h1>
          <p className="text-xl text-blue-100">{description}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          {children}
        </div>

        {/* Navigation */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {prevLesson ? (
            <Link
              href={prevLesson.href}
              className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-lg transition-shadow group"
            >
              <svg className="w-6 h-6 mr-3 text-gray-400 group-hover:text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div>
                <div className="text-sm text-gray-500">Previous</div>
                <div className="font-semibold text-gray-900 group-hover:text-blue-600">{prevLesson.title}</div>
              </div>
            </Link>
          ) : (
            <div></div>
          )}
          {nextLesson && (
            <Link
              href={nextLesson.href}
              className="flex items-center justify-end p-4 bg-white rounded-lg shadow hover:shadow-lg transition-shadow group md:col-start-2"
            >
              <div className="text-right">
                <div className="text-sm text-gray-500">Next</div>
                <div className="font-semibold text-gray-900 group-hover:text-blue-600">{nextLesson.title}</div>
              </div>
              <svg className="w-6 h-6 ml-3 text-gray-400 group-hover:text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
