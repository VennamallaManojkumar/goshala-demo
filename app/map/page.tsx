"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { goshalas } from "@/data/goshalas";

export default function MapPage() {
  const [selectedId, setSelectedId] = useState<number>(goshalas[0].id);
  const selected = goshalas.find((g) => g.id === selectedId)!;

  return (
    <div style={{ backgroundColor: "#FAF6EE" }} className="min-h-screen">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="bg-white border-b border-earth-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <p className="text-sage-600 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Map View
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-gray-900 font-semibold mb-3">
            Goshalas Across Hyderabad
          </h1>
          <p className="text-gray-500 text-base max-w-lg mx-auto leading-relaxed">
            Explore all 4 verified goshala locations. Click any goshala to see
            it on the map.
          </p>
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Goshala Selector ────────────────────────────────────── */}
          <div className="lg:col-span-1">
            <h2 className="font-serif text-lg text-gray-800 font-semibold mb-5">
              Select a Location
            </h2>
            <div className="space-y-3">
              {goshalas.map((g) => {
                const isActive = g.id === selectedId;
                return (
                  <button
                    key={g.id}
                    onClick={() => setSelectedId(g.id)}
                    className={`w-full text-left rounded-xl border p-4 transition-all duration-200 flex items-start gap-3 ${
                      isActive
                        ? "border-sage-600 shadow-md"
                        : "bg-white border-earth-100 hover:border-sage-300 shadow-sm"
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: "#3D6535", borderColor: "#3D6535" }
                        : {}
                    }
                  >
                    {/* Thumbnail */}
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={g.image}
                        alt={g.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p
                        className={`font-serif font-semibold text-sm leading-snug mb-0.5 ${
                          isActive ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {g.name}
                      </p>
                      <p
                        className={`text-xs font-medium mb-1 ${
                          isActive ? "text-sage-200" : "text-sage-600"
                        }`}
                      >
                        {g.area}, Hyderabad
                      </p>
                      <p
                        className={`text-xs leading-relaxed line-clamp-2 ${
                          isActive ? "text-white/75" : "text-gray-500"
                        }`}
                      >
                        {g.shortDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Map + Detail ─────────────────────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Map Embed — key forces re-render on location change */}
            <div className="rounded-xl overflow-hidden border border-earth-100 shadow-sm">
              <iframe
                key={selected.id}
                src={selected.mapEmbedUrl}
                width="100%"
                height="420"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${selected.name}`}
              />
            </div>

            {/* Info Card for selected goshala */}
            <div className="bg-white rounded-xl border border-earth-100 shadow-sm p-6">
              <div className="flex flex-col sm:flex-row gap-5">
                {/* Image */}
                <div className="relative w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={selected.image}
                    alt={selected.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>

                {/* Details */}
                <div className="flex-1">
                  <p className="text-sage-600 text-xs font-semibold tracking-widest uppercase mb-1">
                    {selected.area}, Hyderabad
                  </p>
                  <h3 className="font-serif text-xl text-gray-900 font-semibold mb-2">
                    {selected.name}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {selected.shortDescription}
                  </p>

                  {/* Visiting hours */}
                  <p className="text-xs text-gray-400 mb-4 flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {selected.visitingHours}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/goshalas/${selected.slug}`}
                      className="inline-flex items-center justify-center px-5 py-2.5 bg-sage-600 text-white rounded-md text-sm font-medium tracking-wide transition-colors hover:bg-sage-700"
                    >
                      View Details
                    </Link>
                    <a
                      href={selected.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-2.5 border-2 border-sage-600 text-sage-600 rounded-md text-sm font-medium transition-colors hover:bg-sage-600 hover:text-white"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* All Goshalas Overview strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {goshalas.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedId(g.id)}
                  className={`rounded-lg p-3 text-left border transition-all ${
                    g.id === selectedId
                      ? "border-sage-500 bg-sage-50"
                      : "border-earth-100 bg-white hover:border-sage-300"
                  }`}
                >
                  <p
                    className={`text-xs font-semibold leading-snug ${
                      g.id === selectedId ? "text-sage-700" : "text-gray-700"
                    }`}
                  >
                    {g.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{g.area}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
