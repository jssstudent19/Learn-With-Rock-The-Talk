"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { quizQuestions } from "@/lib/data";
import { useState, useCallback } from "react";

type QuizState = "intro" | "playing" | "result";

export default function QuizPage() {
  const [quizState, setQuizState] = useState<QuizState>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(quizQuestions.length).fill(null));

  const question = quizQuestions[currentQuestion];

  const handleAnswer = useCallback(
    (answer: string) => {
      if (selectedAnswer !== null) return;
      setSelectedAnswer(answer);
      setShowExplanation(true);
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = answer;
      setAnswers(newAnswers);
      if (answer === question.correctAnswer) {
        setScore((s) => s + 1);
      }
    },
    [selectedAnswer, question, currentQuestion, answers]
  );

  const handleNext = useCallback(() => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((q) => q + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizState("result");
    }
  }, [currentQuestion]);

  const resetQuiz = useCallback(() => {
    setQuizState("intro");
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowExplanation(false);
    setAnswers(Array(quizQuestions.length).fill(null));
  }, []);

  const getScoreColor = () => {
    const pct = score / quizQuestions.length;
    if (pct >= 0.8) return "bg-brand-blue-light";
    if (pct >= 0.5) return "bg-brand-yellow";
    return "bg-brand-maroon-light";
  };

  const getScoreMessage = () => {
    const pct = score / quizQuestions.length;
    if (pct >= 0.9) return "Fallacy Master! You can spot bad reasoning from a mile away.";
    if (pct >= 0.7) return "Great job! You have a sharp eye for logical tricks.";
    if (pct >= 0.5) return "Not bad! Keep practicing and you will get even sharper.";
    return "Keep learning! Review the fallacies and try again.";
  };

  return (
    <main className="min-h-screen bg-background">
      <nav className="brutal-border-thick bg-brand-yellow p-3 md:p-4 flex flex-col sm:flex-row items-center justify-between gap-2 sticky top-0 z-50">
        <Link href="/">
          <motion.span
            className="font-black text-base md:text-xl tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
            whileHover={{ scale: 1.05 }}
          >
            CriticalThinking101
          </motion.span>
        </Link>
        <div className="flex gap-2 md:gap-3">
          <Link href="/fallacies">
            <span className="brutal-button bg-white px-3 py-1.5 md:px-4 md:py-2 font-bold text-xs md:text-sm inline-block">
              Fallacies
            </span>
          </Link>
          <Link href="/quiz">
            <span className="brutal-button bg-brand-maroon text-white px-3 py-1.5 md:px-4 md:py-2 font-bold text-xs md:text-sm inline-block">
              Quiz
            </span>
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {quizState === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="text-center"
            >
              <motion.h1
                className="text-4xl md:text-6xl font-black mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 12 }}
              >
                Spot the{" "}
                <span className="bg-brand-maroon text-white px-3 brutal-border inline-block">
                  Fallacy
                </span>
              </motion.h1>

              <motion.div
                className="brutal-card bg-white p-8 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-xl font-black mb-4" style={{ fontFamily: "var(--font-heading)" }}>How It Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                  <div className="brutal-border bg-brand-blue-light p-4">
                    <p className="font-black text-lg mb-1">1. Read</p>
                    <p className="text-sm">
                      You will see a scenario with flawed reasoning
                    </p>
                  </div>
                  <div className="brutal-border bg-brand-yellow p-4">
                    <p className="font-black text-lg mb-1">2. Identify</p>
                    <p className="text-sm">
                      Choose which logical fallacy is being used
                    </p>
                  </div>
                  <div className="brutal-border bg-brand-gray-light p-4">
                    <p className="font-black text-lg mb-1">3. Learn</p>
                    <p className="text-sm">
                      See the correct answer and understand why
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <p className="text-lg mb-2 font-semibold">
                  {quizQuestions.length} questions
                </p>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: quizQuestions.length }).map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 brutal-border bg-brand-maroon"
                    />
                  ))}
                </div>
              </motion.div>

              <motion.button
                className="brutal-button bg-brand-maroon text-white px-10 py-5 text-xl font-black uppercase tracking-wide"
                style={{ fontFamily: "var(--font-heading)" }}
                onClick={() => setQuizState("playing")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                Start Quiz
              </motion.button>
            </motion.div>
          )}

          {quizState === "playing" && (
            <motion.div
              key={`question-${currentQuestion}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
            >
              <div className="flex items-center justify-between mb-6">
                <p className="font-bold font-semibold">
                  Question {currentQuestion + 1} / {quizQuestions.length}
                </p>
                <p className="font-bold font-semibold">
                  Score: {score}
                </p>
              </div>

              <div className="h-3 brutal-border bg-white mb-8">
                <motion.div
                  className="h-full bg-brand-blue"
                  initial={{ width: `${(currentQuestion / quizQuestions.length) * 100}%` }}
                  animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>

              <motion.div
                className="brutal-card bg-white p-6 md:p-8 mb-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-lg md:text-xl font-black mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  What fallacy is this?
                </h2>
                <p className="text-base md:text-lg leading-relaxed bg-brand-yellow brutal-border p-4">
                  {question.scenario}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {question.options.map((option, i) => {
                  let buttonColor = "bg-white";
                  if (selectedAnswer !== null) {
                    if (option === question.correctAnswer) {
                      buttonColor = "bg-brand-blue-light";
                    } else if (option === selectedAnswer) {
                      buttonColor = "bg-brand-maroon-light";
                    }
                  }

                  return (
                    <motion.button
                      key={option}
                      className={`brutal-button ${buttonColor} px-6 py-4 font-bold text-left ${
                        selectedAnswer !== null ? "cursor-default" : "cursor-pointer"
                      }`}
                      onClick={() => handleAnswer(option)}
                      disabled={selectedAnswer !== null}
                      whileHover={selectedAnswer === null ? { scale: 1.03 } : {}}
                      whileTap={selectedAnswer === null ? { scale: 0.97 } : {}}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <span className="font-black mr-2">{String.fromCharCode(65 + i)}.</span>
                      {option}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className={`brutal-border p-5 mb-6 ${
                        selectedAnswer === question.correctAnswer
                          ? "bg-brand-blue-light"
                          : "bg-brand-maroon-light"
                      }`}
                    >
                      <p className="font-black text-lg mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                        {selectedAnswer === question.correctAnswer
                          ? "Correct!"
                          : "Not quite!"}
                      </p>
                      <p className="text-sm leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>

                    <motion.button
                      className="brutal-button bg-brand-blue text-white px-8 py-4 font-black uppercase tracking-wide w-full"
                      style={{ fontFamily: "var(--font-heading)" }}
                      onClick={handleNext}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {currentQuestion < quizQuestions.length - 1
                        ? "Next Question →"
                        : "See Results"}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {quizState === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
              className="text-center"
            >
              <motion.h1
                className="text-4xl md:text-6xl font-black mb-8"
                style={{ fontFamily: "var(--font-heading)" }}
                initial={{ y: -30 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                Quiz{" "}
                <span className="bg-brand-yellow px-3 brutal-border inline-block">
                  Complete!
                </span>
              </motion.h1>

              <motion.div
                className={`brutal-card ${getScoreColor()} p-8 md:p-12 mb-8`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="text-6xl md:text-8xl font-black mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                  {score}/{quizQuestions.length}
                </div>
                <p className="text-xl md:text-2xl font-black" style={{ fontFamily: "var(--font-heading)" }}>
                  {getScoreMessage()}
                </p>
              </motion.div>

              <motion.div
                className="brutal-card bg-white p-6 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="font-black text-lg mb-4" style={{ fontFamily: "var(--font-heading)" }}>Your Answers</h3>
                <div className="space-y-2">
                  {quizQuestions.map((q, i) => (
                    <div
                      key={q.id}
                      className={`brutal-border p-3 flex items-center gap-3 text-left ${
                        answers[i] === q.correctAnswer
                          ? "bg-brand-blue-light/50"
                          : "bg-brand-maroon-light/50"
                      }`}
                    >
                      <span className="font-black text-sm">
                        {i + 1}.
                      </span>
                      <span className="text-xs flex-1">
                        {q.scenario.length > 60
                          ? q.scenario.slice(0, 60) + "..."
                          : q.scenario}
                      </span>
                      <span
                        className={`font-bold text-xs px-2 py-1 brutal-border ${
                          answers[i] === q.correctAnswer
                            ? "bg-brand-blue text-white"
                            : "bg-brand-maroon text-white"
                        }`}
                      >
                        {answers[i] === q.correctAnswer ? "CORRECT" : "WRONG"}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <motion.button
                  className="brutal-button bg-brand-maroon text-white px-8 py-4 font-black uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-heading)" }}
                  onClick={resetQuiz}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Try Again
                </motion.button>
                <Link href="/fallacies">
                  <motion.span
                    className="brutal-button bg-brand-blue text-white px-8 py-4 font-black uppercase tracking-wide inline-block"
                    style={{ fontFamily: "var(--font-heading)" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Review Fallacies
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}