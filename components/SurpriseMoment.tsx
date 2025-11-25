"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const surpriseNotes = [
  "I fall in love with you all over again every single day.",
  "You turn ordinary moments into magic without even trying.",
  "Your smile is my favorite song on repeat.",
  "Every love story is beautiful, but ours is my forever favorite."
  // Swap or add to the surprise notes above to personalize the messages.
];

export function SurpriseMoment() {
  const [note, setNote] = useState<string | null>(null);

  const handleClick = () => {
    const randomNote =
      surpriseNotes[Math.floor(Math.random() * surpriseNotes.length)];
    setNote(randomNote);
  };

  return (
    <section id="surprise" className="px-6 pb-24">
      <div className="glass-card mx-auto flex max-w-3xl flex-col items-center gap-6 px-8 py-10 text-center">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-pink-400">
            A Little Surprise
          </p>
          <h2 className="section-heading mt-2 text-3xl">
            Tap For An Extra Dose Of Love
          </h2>
          <p className="section-subtext mx-auto mt-3">
            Anytime you crave a sweet note from Akshay, press the button below.
          </p>
        </div>

        <button
          onClick={handleClick}
          className="inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-dreamy transition hover:bg-pink-400"
        >
          Reveal A Sweet Message
        </button>

        <div className="relative min-h-[120px] w-full">
          <AnimatePresence mode="wait">
            {note && (
              <motion.div
                key={note}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="mx-auto max-w-xl rounded-2xl border border-pink-100 bg-white/80 p-6 text-lg text-slate-700"
              >
                {note}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}


