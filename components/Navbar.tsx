"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-earth-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="text-2xl">🐄</span>
            <span className="font-serif text-earth-600 text-xl font-semibold tracking-wide">
              Goshala Hyderabad
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-600 hover:text-sage-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/#goshalas"
              className="text-sm font-medium text-gray-600 hover:text-sage-600 transition-colors"
            >
              Goshalas
            </Link>
            <Link
              href="/map"
              className="text-sm font-medium text-gray-600 hover:text-sage-600 transition-colors"
            >
              Map View
            </Link>
            <Link
              href="/#goshalas"
              className="inline-flex items-center justify-center px-5 py-2 bg-sage-600 text-white rounded-md font-medium text-sm tracking-wide transition-colors hover:bg-sage-700"
            >
              Support a Goshala
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-sage-600"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-earth-100 py-4 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2.5 text-sm font-medium text-gray-600 hover:text-sage-600 hover:bg-sage-50 rounded-md"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/#goshalas"
              className="block px-3 py-2.5 text-sm font-medium text-gray-600 hover:text-sage-600 hover:bg-sage-50 rounded-md"
              onClick={() => setMenuOpen(false)}
            >
              Goshalas
            </Link>
            <Link
              href="/map"
              className="block px-3 py-2.5 text-sm font-medium text-gray-600 hover:text-sage-600 hover:bg-sage-50 rounded-md"
              onClick={() => setMenuOpen(false)}
            >
              Map View
            </Link>
            <div className="px-3 pt-2">
              <Link
                href="/#goshalas"
                className="block text-center bg-sage-600 text-white px-4 py-2.5 rounded-md text-sm font-medium hover:bg-sage-700 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Support a Goshala
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
