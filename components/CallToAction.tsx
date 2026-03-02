import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-20 bg-earth-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-earth-200 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
          Make a Difference Today
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold mb-5 leading-snug">
          Every Contribution Counts
        </h2>
        <p className="text-earth-200 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Whether it&apos;s a bag of green fodder, a small donation, or simply
          spreading the word — your action changes a life for these gentle
          animals.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/#goshalas"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-earth-700 rounded-md font-medium text-sm tracking-wide transition-colors hover:bg-earth-50 shadow-md"
          >
            Find a Goshala
          </Link>
          <Link
            href="/map"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-earth-300 text-earth-100 rounded-md font-medium text-sm tracking-wide transition-colors hover:border-white hover:text-white"
          >
            Explore on Map
          </Link>
        </div>
        <p className="text-earth-400 text-xs mt-8">
          Demo site — no real payment integration. Contact goshalas directly.
        </p>
      </div>
    </section>
  );
}
