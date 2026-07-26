"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, MapPin, Sparkles, Compass, Hotel, Users, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { resorts } from "@/data/resorts";

interface GlobalSearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
}

export default function GlobalSearchModal({
  isOpen,
  initialQuery = "",
  onClose,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
    }
  }, [isOpen, initialQuery]);

  const results = useMemo(() => {
    if (!query.trim()) return { destinations: [], experiences: [], resorts: [] };

    const q = query.toLowerCase();

    const matchedDestinations = destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.continent.toLowerCase().includes(q)
    );

    const matchedExperiences = experiences.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q) ||
        e.country.toLowerCase().includes(q)
    );

    const matchedResorts = resorts.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.country.toLowerCase().includes(q)
    );

    return {
      destinations: matchedDestinations.slice(0, 4),
      experiences: matchedExperiences.slice(0, 4),
      resorts: matchedResorts.slice(0, 4),
    };
  }, [query]);

  if (!isOpen) return null;

  const navigateTo = (path: string) => {
    router.push(path);
    onClose();
  };

  const totalResults =
    results.destinations.length +
    results.experiences.length +
    results.resorts.length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl p-6"
        >
          {/* Header Search Input */}
          <div className="relative flex items-center mb-6">
            <Search className="w-6 h-6 text-[#0d3b66] absolute left-4" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, luxury resorts, experiences..."
              className="w-full pl-14 pr-12 py-4 rounded-2xl bg-[#f5f1ed] text-base font-medium text-[#0a0a0a] outline-none focus:ring-2 focus:ring-[#0d3b66]"
            />
            <button
              onClick={onClose}
              className="absolute right-3 p-2 rounded-full hover:bg-black/5 text-[#666666]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Preset Quick Filters if empty */}
          {!query.trim() && (
            <div className="py-4">
              <div className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-3">
                Trending Suggestions
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Maldives",
                  "Swiss Alps",
                  "Santorini",
                  "Kyoto",
                  "Bali",
                ].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-4 py-2 rounded-full bg-[#f5f1ed] text-xs font-medium text-[#0a0a0a] hover:bg-[#0d3b66] hover:text-white transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Live Search Results */}
          {query.trim() && (
            <div className="max-h-[60vh] overflow-y-auto space-y-6 pr-2">
              {totalResults === 0 ? (
                <div className="text-center py-12 text-[#666666] text-sm">
                  No luxury experiences found matching &ldquo;{query}&rdquo;. Try another term like &quot;Maldives&quot; or &quot;Alps&quot;.
                </div>
              ) : (
                <>
                  {/* Destinations Results */}
                  {results.destinations.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-[#0d3b66] uppercase tracking-wider mb-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>Destinations ({results.destinations.length})</span>
                        </div>
                        <button
                          onClick={() => navigateTo("/destinations")}
                          className="text-xs text-[#2a9d8f] hover:underline font-medium"
                        >
                          View All Destinations →
                        </button>
                      </div>
                      <div className="space-y-2">
                        {results.destinations.map((d) => (
                          <div
                            key={d.id}
                            onClick={() => navigateTo("/destinations")}
                            className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[#f5f1ed] cursor-pointer transition-colors"
                          >
                            <img
                              src={d.image}
                              alt={d.name}
                              className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-[#0a0a0a]">
                                {d.name}
                              </h4>
                              <p className="text-xs text-[#666666]">{d.country} • {d.price}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#666666]" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Experiences Results */}
                  {results.experiences.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-[#2a9d8f] uppercase tracking-wider mb-3">
                        <div className="flex items-center gap-2">
                          <Compass className="w-4 h-4" />
                          <span>Adventures ({results.experiences.length})</span>
                        </div>
                        <button
                          onClick={() => navigateTo("/experiences")}
                          className="text-xs text-[#2a9d8f] hover:underline font-medium"
                        >
                          View All Experiences →
                        </button>
                      </div>
                      <div className="space-y-2">
                        {results.experiences.map((e) => (
                          <div
                            key={e.id}
                            onClick={() => navigateTo("/experiences")}
                            className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[#f5f1ed] cursor-pointer transition-colors"
                          >
                            <img
                              src={e.image}
                              alt={e.title}
                              className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-[#0a0a0a]">
                                {e.title}
                              </h4>
                              <p className="text-xs text-[#666666]">{e.location} • {e.price}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#666666]" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Resorts Results */}
                  {results.resorts.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-[#f4a261] uppercase tracking-wider mb-3">
                        <div className="flex items-center gap-2">
                          <Hotel className="w-4 h-4" />
                          <span>Luxury Resorts ({results.resorts.length})</span>
                        </div>
                        <button
                          onClick={() => navigateTo("/resorts")}
                          className="text-xs text-[#f4a261] hover:underline font-medium"
                        >
                          View All Resorts →
                        </button>
                      </div>
                      <div className="space-y-2">
                        {results.resorts.map((r) => (
                          <div
                            key={r.id}
                            onClick={() => navigateTo("/resorts")}
                            className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[#f5f1ed] cursor-pointer transition-colors"
                          >
                            <img
                              src={r.image}
                              alt={r.name}
                              className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-[#0a0a0a]">
                                {r.name}
                              </h4>
                              <p className="text-xs text-[#666666]">
                                {r.location}, {r.country} • ${r.price}/night
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#666666]" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
