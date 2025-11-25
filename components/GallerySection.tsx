const galleryItems = [
  {
    id: 1,
    caption: "Our certified cartoon moment 🤪",
    image: "/1.jpeg"
  },
  {
    id: 2,
    caption: "Street flavors",
    image: "/2.jpeg"
  },
  {
    id: 3,
    caption: "Mountain moments ❤️",
    image: "/3.jpeg"
  },
  {
    id: 4,
    caption: "Street mode activated 🧢",
    image: "/4.jpeg"
  },
  {
    id: 5,
    caption: "Just a moment",
    image: "/5.jpeg"
  },
  {
    id: 6,
    caption: "Yeh pose humse na ho payega 😆",
    image: "/6.jpeg"
  },
  {
    id: 7,
    caption: "Calm moments",
    image: "/7.jpeg"
  },
  {
    id: 8,
    caption: "Black & white, but full of feeling",
    image: "/8.jpeg"
  }
  // Swap captions above and drop in your own photos located in /public.
];

export function GallerySection() {
  return (
    <section id="gallery" className="px-6 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="section-heading">Photo Gallery</h2>
        <p className="section-subtext mx-auto mt-3">
          Replace these placeholders with your favorite memories together.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {galleryItems.map((item) => (
          <figure
            key={item.id}
            className="flex flex-col items-center overflow-hidden rounded-3xl border border-pink-100 bg-white/80 p-4 text-center shadow-sm"
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                className="mb-3 aspect-[4/5] w-full rounded-2xl object-cover object-center"
              />
            ) : (
              <div className="mb-3 flex aspect-[4/5] w-full items-center justify-center rounded-2xl bg-pink-100/60 text-sm text-pink-400">
                Upload soon
              </div>
            )}
            <figcaption className="text-sm text-slate-600">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


