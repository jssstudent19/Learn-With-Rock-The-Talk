"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const floatingShapes = [
  { color: "bg-brand-maroon", size: "w-16 h-16", x: "10%", y: "20%", delay: 0, rotate: 12 },
  { color: "bg-brand-yellow", size: "w-20 h-20", x: "80%", y: "15%", delay: 0.3, rotate: -8 },
  { color: "bg-brand-blue", size: "w-12 h-12", x: "70%", y: "60%", delay: 0.6, rotate: 20 },
  { color: "bg-brand-gray", size: "w-14 h-14", x: "15%", y: "70%", delay: 0.9, rotate: -15 },
  { color: "bg-brand-maroon-light", size: "w-16 h-16", x: "50%", y: "80%", delay: 1.2, rotate: 45 },
  { color: "bg-brand-blue-light", size: "w-10 h-10", x: "90%", y: "40%", delay: 1.5, rotate: 30 },
  { color: "bg-brand-gray-light", size: "w-14 h-14", x: "30%", y: "45%", delay: 1.8, rotate: -25 },
  { color: "bg-brand-yellow-light", size: "w-12 h-12", x: "60%", y: "25%", delay: 2.1, rotate: 60 },
];

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {floatingShapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute ${shape.color} ${shape.size} brutal-border`}
          style={{ left: shape.x, top: shape.y }}
          initial={{ opacity: 0, scale: 0, rotate: shape.rotate }}
          animate={{
            opacity: 0.3,
            scale: 1,
            rotate: shape.rotate,
            y: [0, -15, 0],
          }}
          transition={{
            opacity: { duration: 0.5, delay: shape.delay },
            scale: { duration: 0.5, delay: shape.delay },
            y: { duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.div
          className="brutal-border-thick bg-brand-yellow px-8 py-4 mb-6"
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.2 }}
        >
          <p className="text-lg md:text-xl font-bold tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
            CriticalThinking101
          </p>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-black text-center leading-none mb-4"
          style={{ fontFamily: "var(--font-heading)" }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 70, damping: 10, delay: 0.5 }}
        >
          <span className="inline-block">
            {["Learn", "with", "Rock the Talk"].map((word, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 50, rotate: -5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 12,
                  delay: 0.7 + i * 0.15,
                }}
              >
                {word === "Rock the Talk" ? (
                  <span className="bg-brand-maroon text-white px-3 py-1 brutal-border inline-block">
                    {word}
                  </span>
                ) : (
                  word
                )}
                {i < 2 ? <span className="mx-4" /> : ""}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-center max-w-2xl mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          Master the art of spotting logical fallacies. Think sharper. Argue
          smarter.{" "}
          <span className="bg-brand-yellow px-2 brutal-border inline-block font-semibold">
            No more being fooled.
          </span>
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          <Link href="/fallacies">
            <motion.button
              className="brutal-button bg-brand-maroon text-white px-8 py-4 text-lg md:text-xl font-black uppercase tracking-wide"
              style={{ fontFamily: "var(--font-heading)" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Fallacies
            </motion.button>
          </Link>
          <Link href="/quiz">
            <motion.button
              className="brutal-button bg-brand-maroon text-white px-8 py-4 text-lg md:text-xl font-black uppercase tracking-wide"
              style={{ fontFamily: "var(--font-heading)" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Take the Quiz
            </motion.button>
          </Link>
        </motion.div>


      </div>
    </main>
  );
}