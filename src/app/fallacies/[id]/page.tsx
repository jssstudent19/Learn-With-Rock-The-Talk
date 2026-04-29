"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { fallacies } from "@/lib/data";
import { useState } from "react";

export default function FallacyDetailPage() {
  const params = useParams();
  const fallacy = fallacies.find((f) => f.id === params.id);
  const [activeSection, setActiveSection] = useState<string>("description");

  if (!fallacy) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="brutal-card bg-brand-maroon p-8 text-center text-white">
          <h1 className="text-3xl font-black mb-4" style={{ fontFamily: "var(--font-heading)" }}>Fallacy Not Found</h1>
          <Link href="/fallacies">
            <span className="brutal-button bg-white text-brand-blue px-6 py-3 font-bold inline-block">
              Back to Fallacies
            </span>
          </Link>
        </div>
      </main>
    );
  }

  const currentIndex = fallacies.findIndex((f) => f.id === fallacy.id);
  const prevFallacy = currentIndex > 0 ? fallacies[currentIndex - 1] : null;
  const nextFallacy =
    currentIndex < fallacies.length - 1 ? fallacies[currentIndex + 1] : null;

  const sections = [
    { id: "description", label: "What Is It?" },
    { id: "example", label: "Example" },
    { id: "why", label: "Why It Works" },
    { id: "respond", label: "How To Respond" },
  ];

  const sectionContent: Record<string, React.ReactNode> = {
    description: (
      <motion.div
        key="desc"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.3 }}
        className="bg-white brutal-border p-6"
      >
        <p className="text-lg leading-relaxed">
          {fallacy.description}
        </p>
      </motion.div>
    ),
    example: (
      <motion.div
        key="example"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.3 }}
        className="bg-brand-yellow brutal-border p-6"
      >
        <p className="text-lg leading-relaxed italic">
          {fallacy.example}
        </p>
      </motion.div>
    ),
    why: (
      <motion.div
        key="why"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.3 }}
        className="bg-brand-blue-light brutal-border p-6"
      >
        <p className="text-lg leading-relaxed">
          {fallacy.whyItWorks}
        </p>
      </motion.div>
    ),
    respond: (
      <motion.div
        key="respond"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.3 }}
        className="bg-brand-gray-light brutal-border p-6"
      >
        <p className="text-lg leading-relaxed">
          {fallacy.howToRespond}
        </p>
      </motion.div>
    ),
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

      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="mb-8"
        >
          <Link href="/fallacies">
            <motion.span
              className="brutal-button bg-white px-4 py-2 text-sm font-bold inline-block mb-6"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ← Back to All Fallacies
            </motion.span>
          </Link>

          <div className="flex items-center gap-4 mb-4">
            <motion.div
              className={`${fallacy.color} brutal-border w-20 h-20 flex items-center justify-center font-black text-2xl text-white`}
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              {fallacy.shortName}
            </motion.div>
            <div>
              <h1 className="text-3xl md:text-5xl font-black" style={{ fontFamily: "var(--font-heading)" }}>
                {fallacy.name}
              </h1>
              <span className="text-sm bg-brand-gray-light brutal-border px-3 py-1 inline-block mt-2">
                {fallacy.category} Fallacy
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {sections.map((section) => (
            <motion.button
              key={section.id}
              className={`brutal-button px-4 py-2 font-bold text-sm ${
                activeSection === section.id
                  ? "bg-brand-blue text-white"
                  : "bg-white text-brand-blue"
              }`}
              onClick={() => setActiveSection(section.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {section.label}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {sectionContent[activeSection]}
        </AnimatePresence>

        <motion.div
          className="flex justify-between items-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {prevFallacy ? (
            <Link href={`/fallacies/${prevFallacy.id}`}>
              <motion.span
                className="brutal-button bg-white px-4 py-2 font-bold text-sm inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ← {prevFallacy.name}
              </motion.span>
            </Link>
          ) : (
            <div />
          )}
          {nextFallacy ? (
            <Link href={`/fallacies/${nextFallacy.id}`}>
              <motion.span
                className="brutal-button bg-white px-4 py-2 font-bold text-sm inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {nextFallacy.name} →
              </motion.span>
            </Link>
          ) : (
            <div />
          )}
        </motion.div>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-center text-sm text-brand-gray mb-4">
            {currentIndex + 1} of {fallacies.length}
          </p>
          <div className="flex gap-1 justify-center">
            {fallacies.map((f) => (
              <Link key={f.id} href={`/fallacies/${f.id}`}>
                <motion.div
                  className={`w-3 h-3 brutal-border ${
                    f.id === fallacy.id ? "bg-brand-blue" : "bg-white"
                  }`}
                  whileHover={{ scale: 1.5 }}
                />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}