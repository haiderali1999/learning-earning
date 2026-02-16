"use client";

import { useState, useEffect } from "react";
import { useQuizProgress } from "@/app/hooks/useQuizProgress";

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizProps {
  questions: QuizQuestion[];
  title?: string;
  lessonId: string;
}

export default function Quiz({ questions, title = "Test Your Knowledge", lessonId }: QuizProps) {
  const { saveProgress, getLessonProgress } = useQuizProgress();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(new Set());
  const lessonProgress = getLessonProgress(lessonId);

  const calculateScore = () => {
    return selectedAnswers.reduce((score: number, answer, index) => {
      return answer === questions[index].correctAnswer ? score + 1 : score;
    }, 0);
  };

  // Save progress when quiz is completed
  useEffect(() => {
    if (showResults) {
      const score = calculateScore();
      saveProgress(lessonId, score, questions.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResults]);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
    
    const newAnswered = new Set(answeredQuestions);
    newAnswered.add(currentQuestion);
    setAnsweredQuestions(newAnswered);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setShowResults(false);
    setAnsweredQuestions(new Set());
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreMessage = (percentage: number) => {
    if (percentage === 100) return "🎉 Perfect! You've mastered this lesson!";
    if (percentage >= 80) return "🌟 Excellent! You understand the concepts well!";
    if (percentage >= 60) return "👍 Good job! Review the areas you missed.";
    return "📚 Keep studying! Review the lesson and try again.";
  };

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    const previousBest = lessonProgress?.percentage || 0;
    const isNewBest = percentage > previousBest;

    return (
      <div className="bg-white rounded-lg shadow-md p-8 my-8">
        <h3 className="text-2xl font-bold mb-6 text-center">{title} - Results</h3>
        
        <div className="text-center mb-8">
          <div className={`text-6xl font-bold mb-4 ${getScoreColor(percentage)}`}>
            {percentage}%
          </div>
          <p className="text-xl mb-2">
            You got <strong>{score}</strong> out of <strong>{questions.length}</strong> correct
          </p>
          <p className="text-lg text-gray-600">{getScoreMessage(percentage)}</p>
          
          {lessonProgress && (
            <div className="mt-4 text-sm text-gray-600">
              {isNewBest && percentage > 0 ? (
                <p className="text-green-600 font-semibold">
                  🎊 New Best Score! Previous: {previousBest}%
                </p>
              ) : (
                <p>
                  Your Best: {Math.max(percentage, previousBest)}% | Attempts: {lessonProgress.attemptCount}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-6">
          {questions.map((question, index) => {
            const userAnswer = selectedAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <div
                key={question.id}
                className={`p-6 rounded-lg border-2 ${
                  isCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-lg flex-1">
                    {index + 1}. {question.question}
                  </h4>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      isCorrect ? "bg-green-500 text-white" : "bg-red-500 text-white"
                    }`}
                  >
                    {isCorrect ? "✓ Correct" : "✗ Wrong"}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className={`p-3 rounded ${
                        optionIndex === question.correctAnswer
                          ? "bg-green-200 font-semibold"
                          : optionIndex === userAnswer
                          ? "bg-red-200"
                          : "bg-gray-100"
                      }`}
                    >
                      {optionIndex === question.correctAnswer && "✓ "}
                      {optionIndex === userAnswer && optionIndex !== question.correctAnswer && "✗ "}
                      {option}
                    </div>
                  ))}
                </div>

                {!isCorrect && (
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                    <p className="text-sm font-semibold text-blue-900 mb-1">💡 Explanation:</p>
                    <p className="text-sm text-gray-700">{question.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleReset}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const hasAnswered = selectedAnswers[currentQuestion] !== null;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-md p-8 my-8">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-2xl font-bold">{title}</h3>
          <span className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <h4 className="text-xl font-semibold mb-6">{question.question}</h4>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedAnswers[currentQuestion] === index
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
              }`}
            >
              <span className="font-semibold mr-3">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="px-6 py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
        >
          ← Previous
        </button>

        <div className="flex gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`w-8 h-8 rounded-full text-sm font-semibold transition-colors ${
                index === currentQuestion
                  ? "bg-blue-600 text-white"
                  : answeredQuestions.has(index)
                  ? "bg-green-500 text-white"
                  : "bg-gray-300 text-gray-700"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={!hasAnswered}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {currentQuestion === questions.length - 1 ? "Show Results" : "Next →"}
        </button>
      </div>

      {!hasAnswered && (
        <p className="text-center text-sm text-gray-500 mt-4">
          Please select an answer to continue
        </p>
      )}
    </div>
  );
}
