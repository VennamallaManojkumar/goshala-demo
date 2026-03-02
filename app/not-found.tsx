import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center"
      style={{ backgroundColor: "#FAF6EE" }}
    >
      <div className="text-center px-4">
        <p className="text-6xl mb-4">🐄</p>
        <h1 className="font-serif text-3xl text-gray-900 font-semibold mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-500 text-base mb-8 max-w-sm mx-auto leading-relaxed">
          The goshala or page you are looking for doesn&apos;t exist. Let&apos;s
          get you back home.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-sage-600 text-white rounded-md font-medium text-sm tracking-wide hover:bg-sage-700 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
