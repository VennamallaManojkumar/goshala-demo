import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-earth-700 text-earth-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="text-2xl">🐄</span>
              <span className="font-serif text-white text-lg font-semibold">
                Goshala Hyderabad
              </span>
            </div>
            <p className="text-sm text-earth-200 leading-relaxed max-w-xs">
              A demo platform helping citizens of Hyderabad discover and support
              local goshalas with trust and transparency.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-white text-base font-semibold mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-earth-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#goshalas"
                  className="hover:text-white transition-colors"
                >
                  Find Goshalas
                </Link>
              </li>
              <li>
                <Link
                  href="/map"
                  className="hover:text-white transition-colors"
                >
                  Map View
                </Link>
              </li>
              <li>
                <Link
                  href="/goshalas/sri-gokula-goshala"
                  className="hover:text-white transition-colors"
                >
                  Sri Gokula Goshala
                </Link>
              </li>
              <li>
                <Link
                  href="/goshalas/shanti-gau-seva-trust"
                  className="hover:text-white transition-colors"
                >
                  Shanti Gau Seva Trust
                </Link>
              </li>
            </ul>
          </div>

          {/* Demo Notice */}
          <div>
            <h4 className="font-serif text-white text-base font-semibold mb-5">
              Demo Notice
            </h4>
            <p className="text-sm text-earth-200 leading-relaxed mb-3">
              This is a demo website. All goshala data, contact details, and
              images are for illustration purposes only. No real payment
              integration exists.
            </p>
            <p className="text-sm text-earth-300">
              Built with care for social good.
            </p>
          </div>
        </div>

        <div className="border-t border-earth-600 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-earth-300">
          <p>
            © 2024 Goshala Hyderabad Demo. All data is illustrative only.
          </p>
          <p>Hyderabad, Telangana, India</p>
        </div>
      </div>
    </footer>
  );
}
