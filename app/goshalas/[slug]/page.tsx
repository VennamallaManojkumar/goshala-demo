import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { goshalas, getGoshalaBySlug } from "@/data/goshalas";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return goshalas.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const goshala = getGoshalaBySlug(slug);
  if (!goshala) return { title: "Not Found – Goshala Hyderabad" };
  return {
    title: `${goshala.name} – Goshala Hyderabad`,
    description: goshala.shortDescription,
  };
}

export default async function GoshalaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const goshala = getGoshalaBySlug(slug);

  if (!goshala) notFound();

  return (
    <div style={{ backgroundColor: "#FAF6EE" }} className="min-h-screen">

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 1 — Cinematic Immersive Hero (full viewport height)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col" id="hero">

        {/* Background cow image */}
        <div className="absolute inset-0">
          <Image
            src={goshala.bannerImage}
            alt={`${goshala.name} – a goshala in ${goshala.area}, Hyderabad`}
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />

          {/* Bottom-heavy cinematic gradient — soft, not too dark */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(10,20,10,0.82) 0%, rgba(10,20,10,0.48) 40%, rgba(10,20,10,0.18) 75%, rgba(10,20,10,0.08) 100%)",
            }}
          />

          {/* Subtle side vignette for depth */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.22) 100%)",
            }}
          />
        </div>

        {/* Back link — top left, stays out of the way */}
        <div className="relative z-10 pt-6 px-4 sm:px-8 lg:px-12">
          <Link
            href="/#goshalas"
            className="inline-flex items-center gap-1.5 text-white/55 text-sm hover:text-white/90 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Goshalas
          </Link>
        </div>

        {/* Hero content — vertically centred in remaining space */}
        <div className="relative z-10 flex-1 flex items-center justify-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">

            {/* Eyebrow */}
            <p className="hero-fade-up text-white/55 text-xs font-semibold tracking-[0.32em] uppercase mb-5">
              Serving with Compassion in Hyderabad
            </p>

            {/* Goshala name — large, serif, emotional weight */}
            <h1 className="hero-fade-up-1 font-serif text-white font-semibold leading-tight mb-4"
              style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)" }}
            >
              {goshala.name}
            </h1>

            {/* Location pill */}
            <p className="hero-fade-up-2 text-sm font-semibold tracking-[0.22em] uppercase mb-8"
              style={{ color: "#A8C5A0" }}
            >
              {goshala.area} · Hyderabad
            </p>

            {/* Emotional subheading — 2 lines, human and real */}
            <p className="hero-fade-up-2 text-white/72 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              Every cow here carries the memory of a difficult past — and the hope of a safer
              tomorrow. This is where rescue becomes refuge, and where your support makes that
              story real.
            </p>

            {/* CTA buttons */}
            <div className="hero-fade-up-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#content"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-md font-medium text-sm tracking-wide text-white shadow-lg transition-colors bg-sage-600 hover:bg-sage-700"
              >
                Support This Goshala
              </a>
              <a
                href="#story"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-md font-medium text-sm tracking-wide text-white border-2 transition-colors hover:bg-white/10"
                style={{ borderColor: "rgba(255,255,255,0.45)" }}
              >
                Explore Their Story
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator — bottom centre */}
        <div className="relative z-10 pb-8 flex justify-center hero-fade-up-4">
          <a
            href="#story"
            className="flex flex-col items-center gap-2 transition-colors"
            style={{ color: "rgba(255,255,255,0.38)" }}
          >
            <span className="text-xs font-medium tracking-[0.25em] uppercase">Scroll</span>
            <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 2 — Storytelling Bridge (calm, prose-driven)
      ═══════════════════════════════════════════════════════════════════ */}
      <section id="story" style={{ backgroundColor: "#FAF6EE" }} className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section label + heading */}
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-3" style={{ color: "#4A7A3E" }}>
              Their Story
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 font-semibold leading-snug">
              A Place of Care and Commitment
            </h2>
          </div>

          {/* Emotional paragraphs */}
          <div className="space-y-6">
            <p className="text-gray-600 text-base leading-[1.85] text-left">
              A goshala is more than a shelter — it is a sanctuary where every arrival begins a
              new chapter of healing. At{" "}
              <span className="font-semibold text-gray-800">{goshala.name}</span>, this commitment
              unfolds in the quiet hours before dawn: in the careful hands of devoted caretakers,
              in fresh water set out before the city wakes, and in the slow, gentle return of trust
              to eyes that have known hardship.
            </p>
            <p className="text-gray-600 text-base leading-[1.85] text-left">
              No single person can carry this mission alone. This shelter stands as a living
              testament to what a community looks like when it chooses compassion. Donors,
              volunteers, local families, and people who simply care — they form the invisible
              backbone of everything that happens here, every single day.
            </p>
            <p className="text-gray-600 text-base leading-[1.85] text-left">
              When you choose to visit, contribute, or simply share this story, you step into that
              circle of care. Your support — of time, resources, or even awareness — ensures that
              every cow here continues to receive the dignity, nourishment, and protection they
              deserve. This is not charity. This is community in its truest, most enduring form.
            </p>
          </div>

          {/* Divider with leaf motif */}
          <div className="my-14 flex items-center gap-5">
            <div className="flex-1 h-px" style={{ backgroundColor: "#C8DFC0" }} />
            <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="#7AAF72" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3C7 3 3 7 3 12s9 9 9 9M12 3c5 0 9 4 9 9s-9 9-9 9M12 3v18" />
            </svg>
            <div className="flex-1 h-px" style={{ backgroundColor: "#C8DFC0" }} />
          </div>

          {/* 3-column highlight grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

            <div>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#EEF4EB" }}
              >
                {/* Cow SVG icon */}
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#4A7A3E" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 6a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2M4 6V4a2 2 0 012-2h12a2 2 0 012 2v2" />
                  <circle cx="9" cy="13" r="1.5" fill="#4A7A3E" />
                  <circle cx="15" cy="13" r="1.5" fill="#4A7A3E" />
                </svg>
              </div>
              <p className="font-serif font-semibold text-gray-900 text-base mb-1.5">Rescued Cows</p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Every animal here has been rescued, named, and given a life of safety and steady care.
              </p>
            </div>

            <div>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#EEF4EB" }}
              >
                {/* Community / people SVG */}
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#4A7A3E" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="font-serif font-semibold text-gray-900 text-base mb-1.5">Community Supported</p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Powered by compassionate donors, volunteers, and families who show up for this cause.
              </p>
            </div>

            <div>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#EEF4EB" }}
              >
                {/* Heart / care SVG */}
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#4A7A3E" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <p className="font-serif font-semibold text-gray-900 text-base mb-1.5">Ongoing Care</p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Veterinary attention, fresh fodder, and daily protection — provided without exception.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── Main Content ───────────────────────────────────────────────── */}
      <div id="content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* ── Left Column ──────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-12">
            {/* About */}
            <div>
              <h2 className="font-serif text-2xl text-gray-900 font-semibold mb-6">
                About This Goshala
              </h2>
              <div className="space-y-5">
                {goshala.fullDescription.map((para, i) => (
                  <p key={i} className="text-gray-600 leading-relaxed text-base">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* What They Need Most */}
            <div
              className="rounded-xl p-7 border"
              style={{
                backgroundColor: "#F0F5EE",
                borderColor: "#DCE8D8",
              }}
            >
              <h2 className="font-serif text-xl text-gray-900 font-semibold mb-5 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-sage-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                What They Need Most
              </h2>
              <ul className="space-y-3">
                {goshala.needs.map((need, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: "#4A7A3E" }}
                    />
                    <span className="text-base">{need}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Google Maps */}
            <div>
              <h2 className="font-serif text-xl text-gray-900 font-semibold mb-5">
                Location
              </h2>
              <div className="rounded-xl overflow-hidden border border-earth-100 shadow-sm">
                <iframe
                  src={goshala.mapEmbedUrl}
                  width="100%"
                  height="340"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map location of ${goshala.name}`}
                />
              </div>
              <a
                href={goshala.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 border-2 border-sage-600 text-sage-600 rounded-md text-sm font-medium transition-colors hover:bg-sage-600 hover:text-white"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* ── Right Sidebar ─────────────────────────────────────────── */}
          <div className="space-y-5">
            {/* Visiting Hours */}
            <div className="bg-white rounded-xl p-6 border border-earth-100 shadow-sm">
              <h3 className="font-serif text-lg text-gray-900 font-semibold mb-3 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-sage-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Visiting Hours
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {goshala.visitingHours}
              </p>
            </div>

            {/* Contact Details */}
            <div className="bg-white rounded-xl p-6 border border-earth-100 shadow-sm">
              <h3 className="font-serif text-lg text-gray-900 font-semibold mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-sage-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Contact Details
              </h3>
              <div className="space-y-3">
                <a
                  href={`tel:${goshala.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-sage-600 transition-colors group"
                >
                  <svg
                    className="w-4 h-4 text-sage-400 group-hover:text-sage-600 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  {goshala.phone}
                </a>
                <a
                  href={`mailto:${goshala.email}`}
                  className="flex items-start gap-3 text-sm text-gray-600 hover:text-sage-600 transition-colors group break-all"
                >
                  <svg
                    className="w-4 h-4 text-sage-400 group-hover:text-sage-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  {goshala.email}
                </a>
              </div>
            </div>

            {/* Contact to Donate CTA */}
            <div
              className="rounded-xl p-6 text-white"
              style={{ backgroundColor: "#3D6535" }}
            >
              <h3 className="font-serif text-lg font-semibold mb-2">
                Support This Goshala
              </h3>
              <p
                className="text-sm mb-5 leading-relaxed"
                style={{ color: "#A8C5A0" }}
              >
                Reach out directly to contribute fodder, medicines, or financial
                support. Every act of kindness matters.
              </p>
              <a
                href={`tel:${goshala.phone.replace(/\s/g, "")}`}
                className="block text-center bg-white text-sage-700 px-4 py-3 rounded-md text-sm font-semibold hover:bg-sage-50 transition-colors mb-3"
              >
                Call to Donate
              </a>
              <a
                href={`mailto:${goshala.email}?subject=Donation Inquiry – ${encodeURIComponent(goshala.name)}`}
                className="block text-center border border-white/40 text-white px-4 py-3 rounded-md text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Email to Donate
              </a>
              <p className="text-xs mt-4 text-center" style={{ color: "#7AAF72" }}>
                No online payment. Direct contact only.
              </p>
            </div>

            {/* Back Link */}
            <Link
              href="/#goshalas"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-sage-600 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              View all goshalas
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
