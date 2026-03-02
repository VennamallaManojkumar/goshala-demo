import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1570786968713-2f0282093730?auto=format&fit=crop&w=1920&q=80"
          alt="Peaceful goshala — cows grazing in a green field"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Overlay — soft dark tint for legibility */}
        <div className="absolute inset-0 bg-black/45" />
        {/* Subtle warm gradient at the bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="text-sage-200 text-xs font-semibold tracking-[0.25em] uppercase mb-5">
          Hyderabad&apos;s Goshala Network
        </p>
        <h1 className="font-serif text-white text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-6">
          Support the Care<br />They Deserve.
        </h1>
        <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
          Discover and support verified goshalas across Hyderabad. Visit,
          donate, or contribute essentials with trust.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/#goshalas"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-sage-600 text-white rounded-md font-medium text-sm tracking-wide transition-colors hover:bg-sage-700 shadow-lg"
          >
            Find Goshalas Near You
          </Link>
          <Link
            href="/map"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white rounded-md font-medium text-sm tracking-wide transition-colors hover:bg-white hover:text-sage-700"
          >
            View on Map
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
