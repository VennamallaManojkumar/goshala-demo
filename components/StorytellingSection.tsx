export default function StorytellingSection() {
  return (
    <section
      className="py-20 border-t border-b"
      style={{ backgroundColor: "#FAF6EE", borderColor: "#DCE8D8" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Eyebrow + Heading */}
        <div className="text-center mb-12">
          <p
            className="text-xs font-semibold tracking-[0.22em] uppercase mb-3"
            style={{ color: "#4A7A3E" }}
          >
            Why Goshalas Matter
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 font-semibold leading-snug">
            Ancient Care. Modern Need.
          </h2>
        </div>

        {/* Prose */}
        <div className="space-y-6">
          <p className="text-gray-600 text-base leading-[1.85]">
            In India, the cow has always been more than an animal — she is a symbol of
            sustenance, gentleness, and the bond between humans and the natural world. For
            thousands of years, communities cared for cows as an act of devotion and
            responsibility. A goshala is the physical expression of that commitment: a
            shelter where cows are protected, healed, and allowed to live out their lives
            with dignity.
          </p>
          <p className="text-gray-600 text-base leading-[1.85]">
            Yet today, thousands of cows across Indian cities are abandoned on roads,
            injured by traffic, or left without food and care as urbanisation erodes the
            traditional systems that once supported them. In Hyderabad alone, rescue
            workers and local volunteers respond to hundreds of such cases every year —
            often with limited resources and little public awareness of where help is
            available.
          </p>
          <p className="text-gray-600 text-base leading-[1.85]">
            This platform exists to close that gap. By connecting compassionate citizens
            directly with verified goshalas in their neighbourhood, we make it simple to
            take meaningful action — whether that means visiting, donating essentials, or
            simply knowing that a safe place exists nearby. Every goshala here is run by
            people who have chosen care over convenience. They deserve your support.
          </p>
        </div>

        {/* Divider */}
        <div className="my-14 flex items-center gap-5">
          <div className="flex-1 h-px" style={{ backgroundColor: "#C8DFC0" }} />
          <svg
            className="w-6 h-6 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7AAF72"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3C7 3 3 7 3 12s9 9 9 9M12 3c5 0 9 4 9 9s-9 9-9 9M12 3v18"
            />
          </svg>
          <div className="flex-1 h-px" style={{ backgroundColor: "#C8DFC0" }} />
        </div>

        {/* 3-column highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

          <div>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "#EEF4EB" }}
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#4A7A3E" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="font-serif font-semibold text-gray-900 text-base mb-1.5">
              4 Goshalas Listed
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              Verified shelters across Gachibowli, Kukatpally, Secunderabad, and LB Nagar.
            </p>
          </div>

          <div>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "#EEF4EB" }}
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#4A7A3E" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="font-serif font-semibold text-gray-900 text-base mb-1.5">
              Community Driven
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              Every shelter runs on donations, volunteers, and the compassion of ordinary citizens.
            </p>
          </div>

          <div>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "#EEF4EB" }}
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#4A7A3E" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="font-serif font-semibold text-gray-900 text-base mb-1.5">
              Hyderabad, Telangana
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              A city-wide effort to give abandoned and rescued cows a safe and permanent home.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
