"use client";

import { useEffect, useState } from "react";

export interface QuizProgress {
  lessonId: string;
  score: number;
  percentage: number;
  completed: boolean;
  attemptCount: number;
  bestScore: number;
  lastAttempted: string;
}

const STORAGE_KEY = "typescript-mastery-progress";

export function useQuizProgress() {
  const [progress, setProgress] = useState<Record<string, QuizProgress>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          setProgress(JSON.parse(stored));
        } catch (e) {
          console.error("Failed to load progress:", e);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (lessonId: string, score: number, totalQuestions: number) => {
    const percentage = Math.round((score / totalQuestions) * 100);
    const existing = progress[lessonId];
    
    const newProgress: QuizProgress = {
      lessonId,
      score,
      percentage,
      completed: true,
      attemptCount: (existing?.attemptCount || 0) + 1,
      bestScore: Math.max(score, existing?.bestScore || 0),
      lastAttempted: new Date().toISOString(),
    };

    const updatedProgress = {
      ...progress,
      [lessonId]: newProgress,
    };

    setProgress(updatedProgress);
    
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProgress));
    }
  };

  // Get progress for a specific lesson
  const getLessonProgress = (lessonId: string): QuizProgress | null => {
    return progress[lessonId] || null;
  };

  // Get overall completion stats
  const getOverallStats = () => {
    const allLessons = Object.keys(progress);
    const completedLessons = allLessons.filter(id => progress[id].completed);
    const totalLessons = 15; // We have 15 lessons
    
    const completionPercentage = Math.round((completedLessons.length / totalLessons) * 100);
    const averageScore = completedLessons.length > 0
      ? Math.round(
          completedLessons.reduce((sum, id) => sum + progress[id].percentage, 0) / 
          completedLessons.length
        )
      : 0;

    return {
      completedCount: completedLessons.length,
      totalCount: totalLessons,
      completionPercentage,
      averageScore,
    };
  };

  // Reset all progress
  const resetProgress = () => {
    setProgress({});
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // Reset specific lesson
  const resetLesson = (lessonId: string) => {
    const updatedProgress = { ...progress };
    delete updatedProgress[lessonId];
    setProgress(updatedProgress);
    
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProgress));
    }
  };

  return {
    progress,
    isLoaded,
    saveProgress,
    getLessonProgress,
    getOverallStats,
    resetProgress,
    resetLesson,
  };
}
