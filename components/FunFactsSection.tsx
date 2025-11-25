const funFacts = [
  { label: "Days together", value: "2,190+" },
  { label: "Inside jokes", value: "Too many to count" },
  { label: "Favorite song", value: "Placeholder melody" },
  { label: "Go-to weekend plan", value: "Coffee + long drives" },
  { label: "Shared dreams", value: "A cozy home by the sea" },
  { label: "Bucket list", value: "Tokyo, Paris, and everywhere in between" }
  // Adjust fun facts above with your own numbers and memories.
];

export function FunFactsSection() {
  return (
    <section id="fun-facts" className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="section-heading">Fun Facts</h2>
        <p className="section-subtext mx-auto mt-3">
          Little snapshots that make the Akshay × Asawari love story uniquely
          theirs.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {funFacts.map((fact) => (
          <div
            key={fact.label}
            className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-pink-400">
              {fact.label}
            </p>
            <p className="mt-3 text-2xl font-semibold text-slate-900">
              {fact.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}


