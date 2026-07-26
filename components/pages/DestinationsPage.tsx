"use client";

import { useState, useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Star,
  ArrowRight,
  Search,
  SlidersHorizontal,
  X,
  Heart,
  Clock,
  Globe,
  Calendar,
  Users,
  ChevronLeft,
  ChevronRight,
  Check,
  TrendingUp,
  DollarSign,
  Award,
  Plane,
  CheckCircle2,
  Info,
  Filter,
} from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { destinations, destinationCategories, type Destination } from "@/data/destinations";
import { destinationHighlights } from "@/data/pageContent";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
type SortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "name";

interface Filters {
  minPrice: number;
  maxPrice: number;
  minRating: number;
  continents: string[];
  tags: string[];
}

const ALL_CONTINENTS = ["Asia", "Europe", "South America", "Middle East"];
const ALL_TAGS = ["Beach", "Romance", "Adventure", "Luxury", "Culture", "Nature", "Food", "City"];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "name", label: "A → Z" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Main Page Component
// ─────────────────────────────────────────────────────────────────────────────
export default function DestinationsPage() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams ? searchParams.get("search") || "" : "";
  const initialCategory = searchParams ? searchParams.get("category") || "All" : "All";

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    if (searchParams) {
      const q = searchParams.get("search");
      const cat = searchParams.get("category");
      if (q) setSearch(q);
      if (cat) setActiveCategory(cat);
    }
  }, [searchParams]);

  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [collectionModal, setCollectionModal] = useState<(typeof destinationHighlights)[number] | null>(null);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    minPrice: 0,
    maxPrice: 5000,
    minRating: 0,
    continents: [],
    tags: [],
  });

  const toggleWishlist = useCallback((id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  // ── Filter & sort logic ─────────────────────────────────────────────
  const filtered = destinations
    .filter((d) => {
      const matchesCategory = activeCategory === "All" || d.category === activeCategory;
      const matchesSearch =
        !search ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.country.toLowerCase().includes(search.toLowerCase()) ||
        d.category.toLowerCase().includes(search.toLowerCase()) ||
        d.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesPrice = d.pricePerNight >= filters.minPrice && d.pricePerNight <= filters.maxPrice;
      const matchesRating = d.rating >= filters.minRating;
      const matchesContinent = filters.continents.length === 0 || filters.continents.includes(d.continent);
      const matchesTags = filters.tags.length === 0 || filters.tags.some((t) => d.tags.includes(t));
      return matchesCategory && matchesSearch && matchesPrice && matchesRating && matchesContinent && matchesTags;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc": return a.pricePerNight - b.pricePerNight;
        case "price-desc": return b.pricePerNight - a.pricePerNight;
        case "rating": return b.rating - a.rating;
        case "name": return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

  const activeFilterCount =
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice < 5000 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    filters.continents.length +
    filters.tags.length;

  const resetFilters = () => {
    setFilters({ minPrice: 0, maxPrice: 5000, minRating: 0, continents: [], tags: [] });
  };

  return (
    <SiteShell>
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Explore the World"
        title="Curated"
        highlight="Destinations"
        description="Discover handpicked luxury escapes across the globe — from pristine beaches and alpine peaks to vibrant cultural capitals."
        image="https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Luxury tropical destination"
        stats={[
          { value: "120+", label: "Destinations" },
          { value: "45", label: "Countries" },
          { value: "4.9", label: "Avg. Rating" },
          { value: "50k+", label: "Happy Travelers" },
        ]}
      />

      {/* ── Search & Filter Bar ── */}
      <section className="py-8 px-4 bg-white border-b border-black/5 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto">
          {/* Search Row */}
          <div className="flex flex-col lg:flex-row gap-3 mb-4">
            <div className="flex-1 flex items-center gap-3 bg-[#f5f1ed] rounded-2xl px-5 py-3">
              <Search className="w-5 h-5 text-[#666666] shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by destination, country or vibe…"
                className="flex-1 bg-transparent outline-none text-[#0a0a0a] placeholder-[#999999] text-sm"
              />
              {search && (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSearch("")}
                  className="text-[#666666] hover:text-[#0a0a0a]"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-[#f5f1ed] rounded-2xl px-4 py-3">
                <TrendingUp className="w-4 h-4 text-[#666666]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent outline-none text-sm text-[#0a0a0a] cursor-pointer"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              {/* Filter Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFilters(true)}
                className="relative flex items-center gap-2 px-5 py-3 rounded-2xl border border-black/10 text-[#0a0a0a] hover:bg-[#f5f1ed] transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="text-sm">Filters</span>
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white text-xs flex items-center justify-center font-medium">
                    {activeFilterCount}
                  </span>
                )}
              </motion.button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 items-center">
            {destinationCategories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm transition-all ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white shadow-md"
                    : "bg-[#f5f1ed] text-[#666666] hover:text-[#0a0a0a] hover:bg-[#ede9e3]"
                }`}
              >
                {category}
              </motion.button>
            ))}

            {/* Results count */}
            <span className="ml-auto text-sm text-[#999999]">
              {filtered.length} destination{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </section>

      {/* ── Results Grid ── */}
      <section className="py-16 px-4 bg-white min-h-[50vh]">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-24"
              >
                <div className="w-20 h-20 rounded-full bg-[#f5f1ed] flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-10 h-10 text-[#cccccc]" />
                </div>
                <h3 className="text-2xl text-[#0a0a0a] mb-2">No destinations found</h3>
                <p className="text-[#666666] mb-8">Try adjusting your filters or search term.</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setSearch(""); setActiveCategory("All"); resetFilters(); }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white text-sm"
                >
                  Clear all filters
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filtered.map((destination, index) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                    index={index}
                    isWishlisted={wishlist.has(destination.id)}
                    onWishlist={(e) => toggleWishlist(destination.id, e)}
                    onClick={() => setSelectedDestination(destination)}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Signature Collections ── */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#f5f1ed] to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#0d3b66] text-sm uppercase tracking-wider mb-2 block">Signature Collections</span>
            <h2 className="text-4xl sm:text-5xl text-[#0a0a0a] mb-4">Travel by Passion</h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Curated collections designed around how you love to explore the world
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {destinationHighlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => setCollectionModal(item)}
                className="group relative overflow-hidden rounded-3xl h-80 cursor-pointer"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="text-xs text-white/60 mb-1">{item.count}</div>
                  <h3 className="text-2xl mb-2">{item.title}</h3>
                  <p className="text-white/80 text-sm mb-4">{item.description}</p>
                  <span className="inline-flex items-center gap-2 text-[#f4a261] text-sm font-medium group-hover:gap-3 transition-all">
                    Explore Collection
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wishlist Count Banner (if any) ── */}
      <AnimatePresence>
        {wishlist.size > 0 && !selectedDestination && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
          >
            <div className="flex items-center gap-3 bg-[#0a0a0a] text-white px-6 py-3.5 rounded-full shadow-2xl">
              <Heart className="w-4 h-4 fill-[#e76f51] text-[#e76f51]" />
              <span className="text-sm">{wishlist.size} destination{wishlist.size > 1 ? "s" : ""} saved</span>
              <span className="text-white/40 text-xs">·</span>
              <button
                className="text-xs text-[#f4a261] hover:underline"
                onClick={() => setWishlist(new Set())}
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Filter Drawer ── */}
      <AnimatePresence>
        {showFilters && (
          <FilterDrawer
            filters={filters}
            onChange={setFilters}
            onClose={() => setShowFilters(false)}
            onReset={resetFilters}
            activeCount={activeFilterCount}
          />
        )}
      </AnimatePresence>

      {/* ── Destination Detail Modal ── */}
      <AnimatePresence>
        {selectedDestination && (
          <DestinationModal
            destination={selectedDestination}
            isWishlisted={wishlist.has(selectedDestination.id)}
            onWishlist={() => toggleWishlist(selectedDestination.id)}
            onClose={() => { setSelectedDestination(null); setEnquirySuccess(false); }}
            enquirySuccess={enquirySuccess}
            onEnquirySuccess={() => setEnquirySuccess(true)}
          />
        )}
      </AnimatePresence>

      {/* ── Collection Modal ── */}
      <AnimatePresence>
        {collectionModal && (
          <CollectionModal
            collection={collectionModal}
            destinations={destinations.filter((d) => d.category === collectionModal.filterTag)}
            onClose={() => setCollectionModal(null)}
            onSelectDestination={(d) => { setCollectionModal(null); setSelectedDestination(d); }}
            wishlist={wishlist}
            onWishlist={toggleWishlist}
          />
        )}
      </AnimatePresence>
    </SiteShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Destination Card
// ─────────────────────────────────────────────────────────────────────────────
function DestinationCard({
  destination,
  index,
  isWishlisted,
  onWishlist,
  onClick,
}: {
  destination: Destination;
  index: number;
  isWishlisted: boolean;
  onWishlist: (e: React.MouseEvent) => void;
  onClick: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.07, 0.4) }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-3xl aspect-[4/5] mb-4">
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        >
          <ImageWithFallback
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

        {/* Category pill */}
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm">
          {destination.category}
        </div>

        {/* Wishlist heart */}
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.85 }}
          onClick={onWishlist}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30"
        >
          <Heart
            className={`w-4 h-4 transition-all ${isWishlisted ? "fill-[#e76f51] text-[#e76f51]" : "text-white"}`}
          />
        </motion.button>

        {/* Info at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-3.5 h-3.5 opacity-80" />
            <span className="text-xs opacity-80">{destination.country}</span>
          </div>
          <h3 className="text-2xl mb-3">{destination.name}</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-[#f4a261] text-[#f4a261]" />
              <span className="text-sm">{destination.rating} ({destination.reviews})</span>
            </div>
            <div>
              <span className="text-xl">{destination.price}</span>
              <span className="text-xs opacity-70">/person</span>
            </div>
          </div>
        </div>

        {/* Hover overlay CTA */}
        <div className="absolute inset-0 bg-[#0d3b66]/0 group-hover:bg-[#0d3b66]/20 transition-colors duration-300 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full text-[#0d3b66] text-sm font-medium flex items-center gap-2"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </div>
      </div>

      {/* Below-card info */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2 text-xs text-[#666666]">
          <Clock className="w-3.5 h-3.5" />
          <span>{destination.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#666666]">
          <Globe className="w-3.5 h-3.5" />
          <span>{destination.continent}</span>
        </div>
      </div>
    </motion.article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Filter Drawer
// ─────────────────────────────────────────────────────────────────────────────
function FilterDrawer({
  filters,
  onChange,
  onClose,
  onReset,
  activeCount,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  onClose: () => void;
  onReset: () => void;
  activeCount: number;
}) {
  const toggleArray = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
      />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 overflow-y-auto shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/5">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-[#0d3b66]" />
            <h2 className="text-xl font-medium text-[#0a0a0a]">Filter Destinations</h2>
            {activeCount > 0 && (
              <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white text-xs flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#f5f1ed]"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="flex-1 px-6 py-6 space-y-8">
          {/* Price Range */}
          <div>
            <h3 className="text-base font-medium text-[#0a0a0a] mb-4 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#0d3b66]" />
              Price per Person
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-[#666666]">
                <span>${filters.minPrice.toLocaleString()}</span>
                <span>${filters.maxPrice.toLocaleString()}{filters.maxPrice >= 5000 ? "+" : ""}</span>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-[#999999] mb-1 block">Min Price</label>
                  <input
                    type="range"
                    min={0}
                    max={5000}
                    step={100}
                    value={filters.minPrice}
                    onChange={(e) =>
                      onChange({ ...filters, minPrice: Math.min(Number(e.target.value), filters.maxPrice - 100) })
                    }
                    className="w-full accent-[#0d3b66] h-1.5 rounded-full cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#999999] mb-1 block">Max Price</label>
                  <input
                    type="range"
                    min={0}
                    max={5000}
                    step={100}
                    value={filters.maxPrice}
                    onChange={(e) =>
                      onChange({ ...filters, maxPrice: Math.max(Number(e.target.value), filters.minPrice + 100) })
                    }
                    className="w-full accent-[#0d3b66] h-1.5 rounded-full cursor-pointer"
                  />
                </div>
              </div>
              {/* Quick price buttons */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Under $1k", min: 0, max: 1000 },
                  { label: "$1k – $2k", min: 1000, max: 2000 },
                  { label: "$2k – $3k", min: 2000, max: 3000 },
                  { label: "$3k+", min: 3000, max: 5000 },
                ].map((r) => (
                  <button
                    key={r.label}
                    onClick={() => onChange({ ...filters, minPrice: r.min, maxPrice: r.max })}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      filters.minPrice === r.min && filters.maxPrice === r.max
                        ? "bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white"
                        : "bg-[#f5f1ed] text-[#666666] hover:bg-[#ede9e3]"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Rating */}
          <div>
            <h3 className="text-base font-medium text-[#0a0a0a] mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-[#f4a261]" />
              Minimum Rating
            </h3>
            <div className="flex gap-2">
              {[0, 4.5, 4.7, 4.9].map((r) => (
                <motion.button
                  key={r}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onChange({ ...filters, minRating: r })}
                  className={`flex-1 py-2.5 rounded-xl text-sm transition-all ${
                    filters.minRating === r
                      ? "bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white"
                      : "bg-[#f5f1ed] text-[#666666] hover:bg-[#ede9e3]"
                  }`}
                >
                  {r === 0 ? "Any" : `${r}+`}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Continent */}
          <div>
            <h3 className="text-base font-medium text-[#0a0a0a] mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#0d3b66]" />
              Continent
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {ALL_CONTINENTS.map((c) => (
                <motion.button
                  key={c}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onChange({ ...filters, continents: toggleArray(filters.continents, c) })}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm transition-all text-left ${
                    filters.continents.includes(c)
                      ? "bg-[#0d3b66]/10 text-[#0d3b66] border border-[#0d3b66]/20"
                      : "bg-[#f5f1ed] text-[#666666] hover:bg-[#ede9e3]"
                  }`}
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                    filters.continents.includes(c) ? "bg-[#0d3b66] border-[#0d3b66]" : "border-[#cccccc]"
                  }`}>
                    {filters.continents.includes(c) && <Check className="w-2.5 h-2.5 text-white" />}
                  </div>
                  {c}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Tags / Interests */}
          <div>
            <h3 className="text-base font-medium text-[#0a0a0a] mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#2a9d8f]" />
              Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {ALL_TAGS.map((tag) => (
                <motion.button
                  key={tag}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onChange({ ...filters, tags: toggleArray(filters.tags, tag) })}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    filters.tags.includes(tag)
                      ? "bg-gradient-to-r from-[#2a9d8f] to-[#0d3b66] text-white"
                      : "bg-[#f5f1ed] text-[#666666] hover:bg-[#ede9e3]"
                  }`}
                >
                  {tag}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-5 border-t border-black/5 flex gap-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onReset}
            className="flex-1 py-3.5 rounded-2xl border border-black/10 text-[#0a0a0a] text-sm hover:bg-[#f5f1ed] transition-colors"
          >
            Reset All
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white text-sm"
          >
            Apply Filters
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Destination Detail Modal
// ─────────────────────────────────────────────────────────────────────────────
function DestinationModal({
  destination,
  isWishlisted,
  onWishlist,
  onClose,
  enquirySuccess,
  onEnquirySuccess,
}: {
  destination: Destination;
  isWishlisted: boolean;
  onWishlist: () => void;
  onClose: () => void;
  enquirySuccess: boolean;
  onEnquirySuccess: () => void;
}) {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "book">("overview");

  const nextImage = () => setActiveGalleryIdx((i) => (i + 1) % destination.gallery.length);
  const prevImage = () => setActiveGalleryIdx((i) => (i - 1 + destination.gallery.length) % destination.gallery.length);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !checkIn) return;
    onEnquirySuccess();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="fixed inset-4 md:inset-8 lg:inset-12 bg-white rounded-3xl z-50 overflow-hidden shadow-2xl flex flex-col max-w-5xl mx-auto"
      >
        {/* Image Gallery */}
        <div className="relative h-72 sm:h-96 shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGalleryIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={destination.gallery[activeGalleryIdx]}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Gallery controls */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Close */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>

          {/* Wishlist */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onWishlist}
            className="absolute top-4 right-16 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <Heart className={`w-5 h-5 transition-all ${isWishlisted ? "fill-[#e76f51] text-[#e76f51]" : "text-white"}`} />
          </motion.button>

          {/* Gallery dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {destination.gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveGalleryIdx(i)}
                className={`rounded-full transition-all ${i === activeGalleryIdx ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/40"}`}
              />
            ))}
          </div>

          {/* Destination name on image */}
          <div className="absolute bottom-8 left-6 text-white">
            <div className="flex items-center gap-2 text-sm opacity-80 mb-1">
              <MapPin className="w-4 h-4" />
              <span>{destination.country}</span>
            </div>
            <h2 className="text-3xl font-medium">{destination.name}</h2>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          {/* Stats row */}
          <div className="grid grid-cols-4 border-b border-black/5">
            {[
              { icon: Star, label: "Rating", value: `${destination.rating} (${destination.reviews})`, color: "#f4a261" },
              { icon: DollarSign, label: "From", value: destination.price, color: "#0d3b66" },
              { icon: Clock, label: "Duration", value: destination.duration, color: "#2a9d8f" },
              { icon: Calendar, label: "Best Time", value: destination.bestTime, color: "#e76f51" },
            ].map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="flex flex-col items-center justify-center py-5 gap-1 border-r last:border-r-0 border-black/5">
                <Icon className="w-5 h-5" style={{ color }} />
                <div className="text-xs text-[#999999]">{label}</div>
                <div className="text-sm font-medium text-[#0a0a0a] text-center">{value}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex border-b border-black/5 px-6">
            {(["overview", "book"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm capitalize transition-all border-b-2 -mb-px ${
                  activeTab === tab
                    ? "border-[#0d3b66] text-[#0d3b66] font-medium"
                    : "border-transparent text-[#666666] hover:text-[#0a0a0a]"
                }`}
              >
                {tab === "book" ? "Book / Enquire" : "Overview"}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === "overview" ? (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-8"
                >
                  {/* Description */}
                  <div>
                    <h3 className="text-xl font-medium text-[#0a0a0a] mb-3">About {destination.name}</h3>
                    <p className="text-[#666666] leading-relaxed">{destination.longDescription}</p>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h3 className="text-xl font-medium text-[#0a0a0a] mb-4">Highlights</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {destination.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-3 p-4 rounded-2xl bg-[#f5f1ed]">
                          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#0d3b66] to-[#2a9d8f] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm text-[#0a0a0a]">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Travel Info */}
                  <div>
                    <h3 className="text-xl font-medium text-[#0a0a0a] mb-4 flex items-center gap-2">
                      <Info className="w-5 h-5 text-[#0d3b66]" />
                      Travel Details
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {[
                        { label: "Climate", value: destination.climate },
                        { label: "Language", value: destination.language },
                        { label: "Currency", value: destination.currency },
                        { label: "Best Time", value: destination.bestTime },
                        { label: "Duration", value: destination.duration },
                        { label: "Continent", value: destination.continent },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-white rounded-2xl p-4 border border-black/5">
                          <div className="text-xs text-[#999999] mb-1">{label}</div>
                          <div className="text-sm font-medium text-[#0a0a0a]">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <h3 className="text-xl font-medium text-[#0a0a0a] mb-3">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {destination.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-4 py-1.5 rounded-full text-sm bg-[#0d3b66]/10 text-[#0d3b66]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab("book")}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white flex items-center justify-center gap-2 text-base"
                  >
                    <Plane className="w-5 h-5" />
                    Book This Destination
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="book"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                >
                  <AnimatePresence mode="wait">
                    {enquirySuccess ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", delay: 0.1 }}
                          className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2a9d8f] to-[#0d3b66] flex items-center justify-center mx-auto mb-6"
                        >
                          <CheckCircle2 className="w-10 h-10 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-medium text-[#0a0a0a] mb-2">Enquiry Sent!</h3>
                        <p className="text-[#666666] mb-6 max-w-sm mx-auto">
                          Our luxury travel specialists will reach out to you within 24 hours to craft your perfect itinerary for {destination.name}.
                        </p>
                        <div className="bg-[#f5f1ed] rounded-2xl p-5 text-sm text-left max-w-sm mx-auto space-y-2">
                          <div className="flex justify-between">
                            <span className="text-[#999999]">Destination</span>
                            <span className="text-[#0a0a0a] font-medium">{destination.name}</span>
                          </div>
                          {checkIn && (
                            <div className="flex justify-between">
                              <span className="text-[#999999]">Check-in</span>
                              <span className="text-[#0a0a0a] font-medium">{checkIn}</span>
                            </div>
                          )}
                          {checkOut && (
                            <div className="flex justify-between">
                              <span className="text-[#999999]">Check-out</span>
                              <span className="text-[#0a0a0a] font-medium">{checkOut}</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-[#999999]">Guests</span>
                            <span className="text-[#0a0a0a] font-medium">{guests}</span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onSubmit={handleEnquiry}
                        className="space-y-6"
                      >
                        <div className="bg-gradient-to-r from-[#0d3b66]/5 to-[#2a9d8f]/5 rounded-2xl p-4 border border-[#0d3b66]/10">
                          <div className="text-sm font-medium text-[#0d3b66] mb-1">
                            Enquiry for {destination.name}
                          </div>
                          <div className="text-xs text-[#666666]">
                            Starting from <span className="font-semibold text-[#0a0a0a]">{destination.price}</span> per person
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-[#666666] mb-1.5 block">Check-in Date *</label>
                            <div className="flex items-center gap-2 border border-black/10 rounded-xl px-4 py-3 focus-within:border-[#0d3b66] transition-colors">
                              <Calendar className="w-4 h-4 text-[#666666]" />
                              <input
                                type="date"
                                value={checkIn}
                                onChange={(e) => setCheckIn(e.target.value)}
                                required
                                min={new Date().toISOString().split("T")[0]}
                                className="outline-none w-full text-sm"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-xs text-[#666666] mb-1.5 block">Check-out Date</label>
                            <div className="flex items-center gap-2 border border-black/10 rounded-xl px-4 py-3 focus-within:border-[#0d3b66] transition-colors">
                              <Calendar className="w-4 h-4 text-[#666666]" />
                              <input
                                type="date"
                                value={checkOut}
                                onChange={(e) => setCheckOut(e.target.value)}
                                min={checkIn || new Date().toISOString().split("T")[0]}
                                className="outline-none w-full text-sm"
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="text-xs text-[#666666] mb-1.5 block">Number of Guests</label>
                          <div className="flex items-center gap-3 border border-black/10 rounded-xl px-4 py-3 focus-within:border-[#0d3b66] transition-colors">
                            <Users className="w-4 h-4 text-[#666666]" />
                            <select
                              value={guests}
                              onChange={(e) => setGuests(Number(e.target.value))}
                              className="outline-none w-full text-sm"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                <option key={n} value={n}>
                                  {n} {n === 1 ? "Guest" : "Guests"}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-[#666666] mb-1.5 block">Full Name *</label>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Your name"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-black/10 outline-none focus:border-[#0d3b66] transition-colors text-sm placeholder-[#cccccc]"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-[#666666] mb-1.5 block">Email Address *</label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="your@email.com"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-black/10 outline-none focus:border-[#0d3b66] transition-colors text-sm placeholder-[#cccccc]"
                            />
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white flex items-center justify-center gap-2 text-base"
                        >
                          <Plane className="w-5 h-5" />
                          Send Enquiry
                        </motion.button>

                        <p className="text-xs text-center text-[#999999]">
                          No payment required. Our travel specialists will contact you within 24 hours.
                        </p>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Collection Modal
// ─────────────────────────────────────────────────────────────────────────────
function CollectionModal({
  collection,
  destinations: collectionDests,
  onClose,
  onSelectDestination,
  wishlist,
  onWishlist,
}: {
  collection: (typeof destinationHighlights)[number];
  destinations: Destination[];
  onClose: () => void;
  onSelectDestination: (d: Destination) => void;
  wishlist: Set<string>;
  onWishlist: (id: string, e?: React.MouseEvent) => void;
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: "spring", damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="fixed inset-4 md:inset-12 lg:inset-16 bg-white rounded-3xl z-50 overflow-hidden shadow-2xl flex flex-col max-w-4xl mx-auto"
      >
        {/* Header image */}
        <div className="relative h-48 shrink-0">
          <ImageWithFallback src={collection.image} alt={collection.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="text-xs text-white/60 mb-1">{collection.count}</div>
            <h2 className="text-2xl font-medium">{collection.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-[#666666] mb-6">{collection.description}</p>

          {collectionDests.length > 0 ? (
            <div className="space-y-4">
              {collectionDests.map((d, i) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => onSelectDestination(d)}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-black/5 hover:border-[#0d3b66]/20 hover:bg-[#f5f1ed]/50 cursor-pointer transition-all group"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <ImageWithFallback src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-[#0a0a0a] mb-0.5">{d.name}</h4>
                    <div className="flex items-center gap-1 text-xs text-[#666666] mb-2">
                      <MapPin className="w-3 h-3" />
                      <span>{d.country}</span>
                    </div>
                    <p className="text-xs text-[#999999] truncate">{d.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-medium text-[#0a0a0a]">{d.price}</div>
                    <div className="text-xs text-[#999999] mb-2">/person</div>
                    <div className="flex items-center gap-1 justify-end">
                      <Star className="w-3 h-3 fill-[#f4a261] text-[#f4a261]" />
                      <span className="text-xs text-[#666666]">{d.rating}</span>
                    </div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={(e) => { e.stopPropagation(); onWishlist(d.id, e); }}
                    className="shrink-0"
                  >
                    <Heart className={`w-5 h-5 ${wishlist.has(d.id) ? "fill-[#e76f51] text-[#e76f51]" : "text-[#cccccc]"}`} />
                  </motion.button>
                  <ChevronRight className="w-4 h-4 text-[#cccccc] group-hover:text-[#0d3b66] transition-colors shrink-0" />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-[#999999]">
              <Globe className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No destinations in this collection yet.</p>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Map View (Interactive Pin Map)
// ─────────────────────────────────────────────────────────────────────────────
function MapView({
  destinations: mapDests,
  onSelect,
  wishlist,
  onWishlist,
}: {
  destinations: Destination[];
  onSelect: (d: Destination) => void;
  wishlist: Set<string>;
  onWishlist: (id: string, e?: React.MouseEvent) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);

  // Approximate relative positions on a world map
  const positions: Record<string, { x: number; y: number }> = {
    "maldives-paradise":    { x: 63, y: 55 },
    "swiss-alps-adventure": { x: 48, y: 28 },
    "bali-cultural-journey":{ x: 75, y: 57 },
    "santorini-romance":    { x: 52, y: 32 },
    "patagonia-wilderness": { x: 28, y: 80 },
    "tokyo-urban-discovery":{ x: 80, y: 35 },
    "amalfi-coast":         { x: 50, y: 33 },
    "dubai-opulence":       { x: 60, y: 42 },
    "kyoto-heritage":       { x: 79, y: 36 },
  };

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-black/5" style={{ height: "600px" }}>
      {/* Map background - stylized world map */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#e8f4f8] via-[#d4eaf5] to-[#c8e3f0]">
        <svg viewBox="0 0 100 60" className="w-full h-full opacity-20" preserveAspectRatio="xMidYMid slice">
          {/* Continents simplified shapes */}
          <ellipse cx="48" cy="30" rx="18" ry="12" fill="#2a9d8f" opacity="0.5" />
          <ellipse cx="25" cy="28" rx="12" ry="15" fill="#2a9d8f" opacity="0.5" />
          <ellipse cx="70" cy="32" rx="22" ry="14" fill="#2a9d8f" opacity="0.5" />
          <ellipse cx="28" cy="72" rx="8" ry="12" fill="#2a9d8f" opacity="0.4" />
          <ellipse cx="82" cy="55" rx="6" ry="8" fill="#2a9d8f" opacity="0.4" />
        </svg>
      </div>

      {/* Destination pins */}
      {mapDests.map((d) => {
        const pos = positions[d.id] || { x: 50, y: 50 };
        const isHov = hovered === d.id;
        return (
          <div
            key={d.id}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-full"
            onMouseEnter={() => setHovered(d.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Tooltip */}
            <AnimatePresence>
              {isHov && (
                <motion.div
                  initial={{ opacity: 0, y: 5, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5, scale: 0.9 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-white rounded-2xl shadow-2xl overflow-hidden border border-black/5 pointer-events-none z-10"
                >
                  <ImageWithFallback src={d.image} alt={d.name} className="w-full h-28 object-cover" />
                  <div className="p-3">
                    <h4 className="font-medium text-[#0a0a0a] text-sm">{d.name}</h4>
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-[#f4a261] text-[#f4a261]" />
                        <span className="text-xs text-[#666666]">{d.rating}</span>
                      </div>
                      <span className="text-sm font-medium text-[#0d3b66]">{d.price}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pin */}
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelect(d)}
              className="relative"
            >
              <div className={`px-3 py-1.5 rounded-full text-xs font-medium shadow-lg transition-all ${
                isHov
                  ? "bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white scale-110"
                  : "bg-white text-[#0d3b66] border border-[#0d3b66]/20"
              }`}>
                {d.price}
              </div>
              <div className={`absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent transition-all ${
                isHov ? "border-t-[#2a9d8f]" : "border-t-white"
              }`} />
            </motion.button>
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 border border-black/5">
        <div className="text-xs text-[#666666] mb-2 font-medium">Map View</div>
        <div className="text-xs text-[#999999]">{mapDests.length} destinations shown</div>
        <div className="text-xs text-[#999999] mt-1">Click a pin to view details</div>
      </div>
    </div>
  );
}
