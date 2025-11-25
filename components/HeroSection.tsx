"use client";

import { motion } from "framer-motion";

const floatingHearts = [
  { top: "10%", left: "5%", delay: 0 },
  { top: "25%", right: "10%", delay: 0.3 },
  { bottom: "15%", left: "15%", delay: 0.6 }
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      <div className="absolute inset-0 -z-10 bg-romantic-gradient" />
      <div className="absolute inset-0 -z-10 opacity-60">
        {floatingHearts.map((heart, index) => (
          <motion.span
            key={index}
            className="heart-shape"
            style={heart}
            animate={{ scale: [1, 1.2, 1], rotate: [45, 50, 45] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: heart.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-sm uppercase tracking-[0.4em] text-pink-500"
      >
        Today is the big day
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="max-w-3xl text-4xl font-semibold text-slate-900 sm:text-5xl lg:text-6xl"
      >
        Happy Anniversary My Modak 
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-6 max-w-2xl text-lg text-slate-600"
      >
        Celebrating a love story that keeps getting sweeter with every sunrise.
        {/* Update the line above to personalize the hero subtext */}
      </motion.p>

      <motion.a
        href="#story"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-pink-500 px-8 py-3 text-base font-semibold text-white shadow-dreamy transition hover:bg-pink-400"
      >
        Scroll Through Our Story
      </motion.a>
    </section>
  );
}


