"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const confettiColors = ["#ff9dce", "#ffda7b", "#9dd6ff", "#d6a8ff", "#9ce6c8"];

export function AnniversaryCelebration() {
  const [isOpen, setIsOpen] = useState(false);

  const confetti = useMemo(
    () =>
      Array.from({ length: 20 }).map((_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        delay: Math.random(),
        color:
          confettiColors[Math.floor(Math.random() * confettiColors.length)],
      })),
    []
  );

  return (
    <section id="anniversary" className="px-6 pb-14 mt-20">
      <div className="glass-card mx-auto flex max-w-3xl flex-col items-center gap-6 px-8 py-10 text-center">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-pink-400">
            Three Years Of Us
          </p>
          <h2 className="section-heading mt-2 text-3xl">
            Celebrating Our 3rd Anniversary
          </h2>
          <p className="section-subtext mx-auto mt-3">
            Relive our sweetest memories with this little celebration popup.
          </p>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 px-8 py-3 text-sm font-semibold text-white shadow-dreamy transition hover:opacity-90"
        >
          Let’s Celebrate 3 Years
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white/95 p-10 text-center shadow-2xl"
            >
              <div className="pointer-events-none absolute inset-0">
                {confetti.map((piece) => (
                  <motion.span
                    key={piece.id}
                    initial={{ y: -80, opacity: 0 }}
                    animate={{ y: 420, opacity: [1, 1, 0] }}
                    transition={{
                      repeat: Infinity,
                      repeatDelay: 2,
                      duration: 2.6,
                      delay: piece.delay,
                    }}
                    className="absolute h-3 w-1 rounded-full"
                    style={{ left: piece.left, backgroundColor: piece.color }}
                  />
                ))}
              </div>

              <p className="text-sm uppercase tracking-[0.4em] text-rose-400">
                Three years down, forever to explore
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-slate-900">
                Happy Anniversary, Love
              </h3>
              <p className="mt-4 text-lg text-slate-600">
                For the laughter, late-night talks, and a love that grows daily
                — here’s to countless adventures still ahead.
              </p>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-8 rounded-full border border-rose-200 px-6 py-2 text-sm font-medium text-rose-500 transition hover:bg-rose-50"
              >
                Close the Celebration
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


