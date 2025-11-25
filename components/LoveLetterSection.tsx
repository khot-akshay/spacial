export function LoveLetterSection() {
  return (
    <section id="letter" className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="section-heading">Love Letter</h2>
        <p className="section-subtext mx-auto mt-3">
          A note straight from Akshay to Asawari, written with all the love in
          the world.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl rounded-[2.5rem] border border-pink-100 bg-white/80 p-10 shadow-dreamy">
        <p className="text-sm uppercase tracking-[0.4em] text-pink-400">
          From Akshay
        </p>
        <h3 className="mt-2 text-3xl font-semibold text-slate-900">
          To my dearest Asawari
        </h3>
        <div className="mt-6 space-y-6 text-lg text-slate-700 letter-font">
          <p>
            My love, today we celebrate another chapter of us — another year
            of shared smiles, inside jokes, and all the tiny moments that make
            life feel so full. {/* Replace everything inside this paragraph with Akshay's real message */}
          </p>
          <p>
            Thank you for being my calm, my adventure, and my favorite hello.
            I am endlessly grateful for the way you see the world and for the
            way you see me. Here is to many more sunrises together.
          </p>
          <p className="text-right text-2xl text-pink-500">
            All my love, <br /> Akshay
          </p>
        </div>
      </div>
    </section>
  );
}


