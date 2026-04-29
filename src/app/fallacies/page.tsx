"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fallacies } from "@/lib/data";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotate: -2 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 12 },
  },
};

export default function FallaciesPage() {
  return (
    <main className="min-h-screen bg-background">
      <nav className="brutal-border-thick bg-brand-yellow p-3 md:p-4 flex flex-col sm:flex-row items-center justify-between gap-2 sticky top-0 z-50">
        <Link href="/">
          <motion.span
            className="font-black text-base md:text-xl tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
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

      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-black mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Logical{" "}
            <span className="bg-brand-maroon text-white px-3 brutal-border inline-block">
              Fallacies
            </span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Learn to spot the tricks that break good reasoning. Click any card
            to dive deeper.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {fallacies.map((fallacy) => (
            <motion.div key={fallacy.id} variants={cardVariants}>
              <Link href={`/fallacies/${fallacy.id}`}>
                <motion.div
                  className="brutal-card bg-white p-6 h-full cursor-pointer relative overflow-hidden"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`${fallacy.color} brutal-border w-14 h-14 flex items-center justify-center font-black text-lg shrink-0 text-white`}
                    >
                      {fallacy.shortName}
                    </div>
                    <div>
                      <h2 className="text-xl font-black leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
                        {fallacy.name}
                      </h2>
                      <span className="text-xs bg-brand-gray-light brutal-border px-2 py-0.5 inline-block mt-1">
                        {fallacy.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-4">
                    {fallacy.description.length > 140
                      ? fallacy.description.slice(0, 140) + "..."
                      : fallacy.description}
                  </p>
                  <div className="bg-brand-yellow-light brutal-border p-3">
                    <p className="text-xs italic">
                      {fallacy.example.length > 100
                        ? fallacy.example.slice(0, 100) + "..."
                        : fallacy.example}
                    </p>
                  </div>
                  <motion.div
                    className="absolute bottom-3 right-3 text-xs font-bold text-brand-blue"
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    Read more →
                  </motion.div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <Link href="/quiz">
            <motion.button
              className="brutal-button bg-brand-maroon text-white px-10 py-5 text-xl font-black uppercase tracking-wide"
              style={{ fontFamily: "var(--font-heading)" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ready for the Quiz? Test Yourself
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}