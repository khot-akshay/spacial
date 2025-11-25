"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    title: "First time we met",
    date: "March 2019",
    description:
      "The spark that started it all — shy smiles, quick glances, and a feeling that everything had just changed."
  },
  {
    title: "First date",
    date: "April 2019",
    description:
      "Coffee turned into hours of laughter, and the rest of the world slowly faded away."
  },
  {
    title: "Favorite trip together",
    date: "June 2021",
    description:
      "From sunrise hikes to midnight talks, that adventure became the story you both tell again and again."
  },
  {
    title: "Funniest memory",
    date: "September 2022",
    description:
      "Inside jokes, goofy dances, and the reminder that love is equal parts romance and laughter."
  }
  // Add or customize milestones above to match your real timeline.
];

export function TimelineSection() {
  return (
    <section id="story" className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="section-heading">Our Story</h2>
        <p className="section-subtext mx-auto mt-3">
          A few favorite chapters from the Akshay ✦ Asawari love story.
        </p>
      </div>

      <div className="relative mx-auto mt-12 max-w-4xl">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-pink-200 to-pink-400 sm:left-1/2 sm:block" />

        <div className="space-y-10">
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card relative grid gap-4 px-6 py-6 sm:grid-cols-2 ${
                index % 2 === 0 ? "sm:text-right" : "sm:text-left"
              }`}
            >
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-400">
                {milestone.date}
              </div>
              <div className="text-left sm:text-inherit">
                <h3 className="text-2xl font-semibold text-slate-900">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-slate-600">{milestone.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


