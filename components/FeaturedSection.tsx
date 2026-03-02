"use client";

import { useState } from "react";
import { goshalas } from "@/data/goshalas";
import GoshalaCard from "./GoshalaCard";

const AREAS = ["All Areas", "Gachibowli", "Kukatpally", "Secunderabad", "LB Nagar"];

export default function FeaturedSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("All Areas");

  const filtered = goshalas.filter((g) => {
    const matchesArea =
      selectedArea === "All Areas" || g.area === selectedArea;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      g.name.toLowerCase().includes(q) ||
      g.area.toLowerCase().includes(q) ||
      g.shortDescription.toLowerCase().includes(q);
    return matchesArea && matchesSearch;
  });

  return (
    <section id="goshalas" className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sage-600 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Featured
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 font-semibold mb-4">
            Goshalas Near You
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Verified shelters across Hyderabad, waiting for your support and
            compassion.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-2xl mx-auto">
          {/* Search Input */}
          <div className="relative flex-1">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by name or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-earth-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* Area Filter */}
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="px-4 py-3 border border-earth-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent text-gray-700 cursor-pointer"
          >
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((goshala) => (
              <GoshalaCard key={goshala.id} goshala={goshala} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🐄</p>
            <p className="text-gray-500 text-base font-medium">
              No goshalas found for your search.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedArea("All Areas");
              }}
              className="mt-4 text-sm text-sage-600 hover:text-sage-700 underline underline-offset-2"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
