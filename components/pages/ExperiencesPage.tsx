"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Clock,
  ArrowRight,
  Star,
  MapPin,
  Users,
  Search,
  X,
  Heart,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  Calendar,
  SlidersHorizontal,
  TrendingUp,
  DollarSign,
  Shield,
  Award,
  Zap,
  Filter,
} from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { experiences, experienceTypes, type Experience } from "@/data/experiences";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
type SortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "duration";

interface Filters {
  minPrice: number;
  maxPrice: number;
  minRating: number;
  difficulties: string[];
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Highest Rated" },
];

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: "text-emerald-600 bg-emerald-50",
  Moderate: "text-amber-600 bg-amber-50",
  Challenging: "text-orange-600 bg-orange-50",
  Expert: "text-red-600 bg-red-50",
};

const WHY_BOOK = [
  {
    icon: Shield,
    title: "Expert Local Guides",
    description: "Certified professionals with deep regional knowledge and decades of experience.",
    color: "#0d3b66",
  },
  {
    icon: Users,
    title: "Small Group Sizes",
    description: "Intimate experiences with personalised attention — never lost in a crowd.",
    color: "#2a9d8f",
  },
  {
    icon: Zap,
    title: "Flexible Booking",
    description: "Free cancellation up to 48 hours before departure, no questions asked.",
    color: "#f4a261",
  },
  {
    icon: Award,
    title: "Premium Inclusions",
    description: "Transport, meals, and all equipment included in every package price.",
    color: "#e76f51",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────
export default function ExperiencesPage() {
  const [activeType, setActiveType] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [selected, setSelected] = useState<Experience | null>(null);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<Filters>({
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
    difficulties: [],
  });

  const toggleWishlist = useCallback((id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const filtered = experiences
    .filter((e) => {
      const matchesType = activeType === "All" || e.type === activeType;
      const matchesSearch =
        !search ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.location.toLowerCase().includes(search.toLowerCase()) ||
        e.country.toLowerCase().includes(search.toLowerCase()) ||
        e.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesPrice = e.priceValue >= filters.minPrice && e.priceValue <= filters.maxPrice;
      const matchesRating = e.rating >= filters.minRating;
      const matchesDiff = filters.difficulties.length === 0 || filters.difficulties.includes(e.difficulty);
      return matchesType && matchesSearch && matchesPrice && matchesRating && matchesDiff;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc": return a.priceValue - b.priceValue;
        case "price-desc": return b.priceValue - a.priceValue;
        case "rating": return b.rating - a.rating;
        default: return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });

  const activeFilterCount =
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice < 1000 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    filters.difficulties.length;

  const resetFilters = () =>
    setFilters({ minPrice: 0, maxPrice: 1000, minRating: 0, difficulties: [] });

  const featuredExperience = experiences.find((e) => e.featured && e.type === (activeType === "All" ? e.type : activeType))
    || experiences.find((e) => e.featured);

  return (
    <SiteShell>
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Adventures Await"
        title="Unforgettable"
        highlight="Experiences"
        description="From adrenaline-pumping adventures to serene cultural immersions — every journey is crafted for the extraordinary."
        image="https://images.unsplash.com/photo-1682687982502-1529b3b33f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Scuba diving adventure"
        stats={[
          { value: "200+", label: "Experiences" },
          { value: "30", label: "Categories" },
          { value: "4.9", label: "Avg. Rating" },
          { value: "24/7", label: "Concierge" },
        ]}
      />

      {/* ── Search & Filter Bar ── */}
      <section className="py-8 px-4 bg-[#0a0a0a] sticky top-20 z-30 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-3 mb-4">
            {/* Search */}
            <div className="flex-1 flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/10">
              <Search className="w-5 h-5 text-white/50 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by experience, location, or interest…"
                className="flex-1 bg-transparent outline-none text-white placeholder-white/40 text-sm"
              />
              {search && (
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => setSearch("")}>
                  <X className="w-4 h-4 text-white/50 hover:text-white" />
                </motion.button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* Sort */}
              <div className="flex items-center gap-2 bg-white/10 rounded-2xl px-4 py-3 border border-white/10">
                <TrendingUp className="w-4 h-4 text-white/50" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent outline-none text-sm text-white cursor-pointer"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value} className="bg-[#0a0a0a]">{o.label}</option>
                  ))}
                </select>
              </div>

              {/* Filter */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFilters(true)}
                className="relative flex items-center gap-2 px-5 py-3 rounded-2xl border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="text-sm">Filters</span>
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-xs flex items-center justify-center font-medium">
                    {activeFilterCount}
                  </span>
                )}
              </motion.button>
            </div>
          </div>

          {/* Type Tabs */}
          <div className="flex flex-wrap gap-2 items-center">
            {experienceTypes.map((type) => (
              <motion.button
                key={type}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveType(type)}
                className={`px-5 py-2 rounded-full text-sm transition-all ${activeType === type
                  ? "bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white shadow-lg"
                  : "bg-white/10 text-white/70 hover:text-white border border-white/10"
                  }`}
              >
                {type}
              </motion.button>
            ))}
            <span className="ml-auto text-sm text-white/40">
              {filtered.length} experience{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </section>

      {/* ── Featured Experience Banner ── */}
      {featuredExperience && activeType === "All" && !search && (
        <section className="px-4 pt-16 pb-4 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto">
            <span className="text-[#f4a261] text-xs uppercase tracking-widest mb-4 block">⭐ Featured Experience</span>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setSelected(featuredExperience)}
              className="group relative overflow-hidden rounded-3xl cursor-pointer"
              style={{ height: "420px" }}
            >
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.8 }}
              >
                <ImageWithFallback
                  src={featuredExperience.image}
                  alt={featuredExperience.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
              <div className="absolute inset-0 flex items-end p-10 text-white">
                <div className="max-w-lg">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs mb-4 ${DIFFICULTY_COLORS[featuredExperience.difficulty]}`}>
                    {featuredExperience.difficulty}
                  </div>
                  <h2 className="text-4xl font-medium mb-3">{featuredExperience.title}</h2>
                  <p className="text-white/80 mb-6">{featuredExperience.description}</p>
                  <div className="flex items-center gap-6 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-[#f4a261] text-[#f4a261]" />
                      <span className="text-sm">{featuredExperience.rating} ({featuredExperience.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-white/60" />
                      <span className="text-sm">{featuredExperience.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-white/60" />
                      <span className="text-sm">{featuredExperience.country}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-3 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white flex items-center gap-2"
                    >
                      Book Now — {featuredExperience.price}
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                    <span className="text-white/50 text-sm">per person</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Experiences Grid ── */}
      <section className="py-12 px-4 bg-[#0a0a0a] text-white relative overflow-hidden min-h-[50vh]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d3b66]/20 to-[#2a9d8f]/20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-24"
              >
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-white/30" />
                </div>
                <h3 className="text-2xl mb-2">No experiences found</h3>
                <p className="text-white/50 mb-8">Try adjusting your search or filters.</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setSearch(""); setActiveType("All"); resetFilters(); }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-sm"
                >
                  Clear all filters
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((experience, index) => (
                  <ExperienceCard
                    key={experience.id}
                    experience={experience}
                    index={index}
                    isWishlisted={wishlist.has(experience.id)}
                    onWishlist={(e) => toggleWishlist(experience.id, e)}
                    onClick={() => setSelected(experience)}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Why Book With Us ── */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#f4a261] text-sm uppercase tracking-wider mb-2 block">
              The Wanderluxe Difference
            </span>
            <h2 className="text-4xl sm:text-5xl text-[#0a0a0a] mb-4">Why Book With Us</h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Every experience is hand-curated, locally guided, and backed by our luxury travel guarantee.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_BOOK.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="p-8 rounded-3xl bg-[#f5f1ed] border border-black/5 group"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="text-lg mb-2 text-[#0a0a0a]">{item.title}</h3>
                  <p className="text-sm text-[#666666] leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-white text-center">
            {[
              { value: "200+", label: "Curated Experiences" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "50k+", label: "Happy Adventurers" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl font-medium mb-2">{stat.value}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wishlist Banner ── */}
      <AnimatePresence>
        {wishlist.size > 0 && !selected && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
          >
            <div className="flex items-center gap-3 bg-[#0a0a0a] text-white px-6 py-3.5 rounded-full shadow-2xl">
              <Heart className="w-4 h-4 fill-[#e76f51] text-[#e76f51]" />
              <span className="text-sm">{wishlist.size} saved</span>
              <span className="text-white/40 text-xs">·</span>
              <button className="text-xs text-[#f4a261] hover:underline" onClick={() => setWishlist(new Set())}>
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Filter Drawer ── */}
      <AnimatePresence>
        {showFilters && (
          <ExperienceFilterDrawer
            filters={filters}
            onChange={setFilters}
            onClose={() => setShowFilters(false)}
            onReset={resetFilters}
            activeCount={activeFilterCount}
          />
        )}
      </AnimatePresence>

      {/* ── Experience Detail Modal ── */}
      <AnimatePresence>
        {selected && (
          <ExperienceModal
            experience={selected}
            isWishlisted={wishlist.has(selected.id)}
            onWishlist={() => toggleWishlist(selected.id)}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </SiteShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Experience Card
// ─────────────────────────────────────────────────────────────────────────────
function ExperienceCard({
  experience,
  index,
  isWishlisted,
  onWishlist,
  onClick,
}: {
  experience: Experience;
  index: number;
  isWishlisted: boolean;
  onWishlist: (e: React.MouseEvent) => void;
  onClick: () => void;
}) {
  const Icon = experience.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.07, 0.4) }}
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all hover:shadow-2xl">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <ImageWithFallback
              src={experience.image}
              alt={experience.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

          {/* Icon badge */}
          <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md p-3 rounded-xl">
            <Icon className="w-5 h-5 text-white" />
          </div>

          {/* Wishlist */}
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            onClick={onWishlist}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-[#e76f51] text-[#e76f51]" : "text-white"}`} />
          </motion.button>

          {/* Featured badge */}
          {experience.featured && (
            <div className="absolute top-4 left-[4.5rem] bg-gradient-to-r from-[#f4a261] to-[#e76f51] px-2 py-1 rounded-full text-white text-xs">
              Featured
            </div>
          )}

          {/* Duration & rating */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Clock className="w-4 h-4" />
              <span>{experience.duration}</span>
            </div>
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-[#f4a261] text-[#f4a261]" />
              <span className="text-xs text-white">{experience.rating}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Type + Difficulty */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-white/50 uppercase tracking-wider">{experience.type}</span>
            <span className="text-white/20">·</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[experience.difficulty]}`}>
              {experience.difficulty}
            </span>
          </div>

          <h3 className="text-xl text-white mb-2">{experience.title}</h3>
          <p className="text-white/60 text-sm mb-4 line-clamp-2">{experience.description}</p>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-white/50 mb-5">
            <MapPin className="w-3.5 h-3.5" />
            <span>{experience.location}, {experience.country}</span>
          </div>

          {/* Price + CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div>
              <span className="text-2xl text-[#f4a261]">{experience.price}</span>
              <span className="text-xs text-white/40 ml-1">/ person</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-gradient-to-r hover:from-[#f4a261] hover:to-[#e76f51] border border-white/20 hover:border-transparent text-sm text-white transition-all"
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Experience Filter Drawer
// ─────────────────────────────────────────────────────────────────────────────
function ExperienceFilterDrawer({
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
  const toggleDiff = (d: string) => {
    const arr = filters.difficulties;
    onChange({
      ...filters,
      difficulties: arr.includes(d) ? arr.filter((v) => v !== d) : [...arr, d],
    });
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
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#111111] z-50 overflow-y-auto shadow-2xl flex flex-col border-l border-white/10"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-[#f4a261]" />
            <h2 className="text-xl font-medium text-white">Filter Experiences</h2>
            {activeCount > 0 && (
              <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-xs flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </div>
          <motion.button whileTap={{ scale: 0.9 }} onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white">
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="flex-1 px-6 py-6 space-y-8">
          {/* Price Range */}
          <div>
            <h3 className="text-base font-medium text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#f4a261]" />
              Price per Person
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-white/50">
                <span>${filters.minPrice}</span>
                <span>${filters.maxPrice}{filters.maxPrice >= 1000 ? "+" : ""}</span>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-white/30 mb-1 block">Min Price</label>
                  <input
                    type="range" min={0} max={1000} step={10}
                    value={filters.minPrice}
                    onChange={(e) => onChange({ ...filters, minPrice: Math.min(Number(e.target.value), filters.maxPrice - 10) })}
                    className="w-full accent-[#f4a261] h-1.5 rounded-full cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/30 mb-1 block">Max Price</label>
                  <input
                    type="range" min={0} max={1000} step={10}
                    value={filters.maxPrice}
                    onChange={(e) => onChange({ ...filters, maxPrice: Math.max(Number(e.target.value), filters.minPrice + 10) })}
                    className="w-full accent-[#f4a261] h-1.5 rounded-full cursor-pointer"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Under $150", min: 0, max: 150 },
                  { label: "$150–$300", min: 150, max: 300 },
                  { label: "$300–$500", min: 300, max: 500 },
                  { label: "$500+", min: 500, max: 1000 },
                ].map((r) => (
                  <button
                    key={r.label}
                    onClick={() => onChange({ ...filters, minPrice: r.min, maxPrice: r.max })}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${filters.minPrice === r.min && filters.maxPrice === r.max
                      ? "bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white"
                      : "bg-white/10 text-white/60 hover:bg-white/20"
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
            <h3 className="text-base font-medium text-white mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-[#f4a261]" />
              Minimum Rating
            </h3>
            <div className="flex gap-2">
              {[0, 4.5, 4.7, 4.9].map((r) => (
                <motion.button
                  key={r}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onChange({ ...filters, minRating: r })}
                  className={`flex-1 py-2.5 rounded-xl text-sm transition-all ${filters.minRating === r
                    ? "bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white"
                    : "bg-white/10 text-white/60 hover:bg-white/20"
                    }`}
                >
                  {r === 0 ? "Any" : `${r}+`}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <h3 className="text-base font-medium text-white mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#f4a261]" />
              Difficulty Level
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {(["Easy", "Moderate", "Challenging", "Expert"] as const).map((d) => (
                <motion.button
                  key={d}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toggleDiff(d)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm transition-all text-left ${filters.difficulties.includes(d)
                    ? "bg-white/20 text-white border border-white/30"
                    : "bg-white/5 text-white/60 hover:bg-white/10 border border-transparent"
                    }`}
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${filters.difficulties.includes(d) ? "bg-[#f4a261] border-[#f4a261]" : "border-white/30"
                    }`}>
                    {filters.difficulties.includes(d) && <Check className="w-2.5 h-2.5 text-white" />}
                  </div>
                  {d}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-white/10 flex gap-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onReset}
            className="flex-1 py-3.5 rounded-2xl border border-white/20 text-white text-sm hover:bg-white/10 transition-colors"
          >
            Reset All
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-sm"
          >
            Apply Filters
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Experience Detail Modal
// ─────────────────────────────────────────────────────────────────────────────
function ExperienceModal({
  experience,
  isWishlisted,
  onWishlist,
  onClose,
}: {
  experience: Experience;
  isWishlisted: boolean;
  onWishlist: () => void;
  onClose: () => void;
}) {
  const Icon = experience.icon;
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "book">("overview");
  const [bookingDate, setBookingDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const nextImage = () => setActiveGalleryIdx((i) => (i + 1) % experience.gallery.length);
  const prevImage = () => setActiveGalleryIdx((i) => (i - 1 + experience.gallery.length) % experience.gallery.length);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !bookingDate) return;
    setBookingSuccess(true);
  };

  const totalPrice = experience.priceValue * guests;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="fixed inset-4 md:inset-8 lg:inset-10 bg-[#111111] rounded-3xl z-50 overflow-hidden shadow-2xl flex flex-col max-w-5xl mx-auto border border-white/10"
      >
        {/* Gallery */}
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
                src={experience.gallery[activeGalleryIdx]}
                alt={experience.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/40" />

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60"
          >
            <X className="w-5 h-5" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onWishlist}
            className="absolute top-4 right-16 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? "fill-[#e76f51] text-[#e76f51]" : "text-white"}`} />
          </motion.button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {experience.gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveGalleryIdx(i)}
                className={`rounded-full transition-all ${i === activeGalleryIdx ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/40"}`}
              />
            ))}
          </div>

          <div className="absolute bottom-8 left-6 text-white">
            <div className="flex items-center gap-2 text-sm text-white/60 mb-1">
              <Icon className="w-4 h-4" />
              <span>{experience.type}</span>
              <span className="text-white/30">·</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${DIFFICULTY_COLORS[experience.difficulty]}`}>
                {experience.difficulty}
              </span>
            </div>
            <h2 className="text-3xl font-medium">{experience.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Stats */}
          <div className="grid grid-cols-4 border-b border-white/10">
            {[
              { icon: Star, label: "Rating", value: `${experience.rating} (${experience.reviewCount})`, color: "#f4a261" },
              { icon: DollarSign, label: "From", value: experience.price, color: "#0d3b66" },
              { icon: Clock, label: "Duration", value: experience.duration, color: "#2a9d8f" },
              { icon: Users, label: "Group Size", value: experience.groupSize, color: "#e76f51" },
            ].map(({ icon: IcnComp, label, value, color }) => (
              <div key={label} className="flex flex-col items-center justify-center py-5 gap-1 border-r last:border-r-0 border-white/10">
                <IcnComp className="w-5 h-5" style={{ color }} />
                <div className="text-xs text-white/40">{label}</div>
                <div className="text-sm font-medium text-white text-center">{value}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex border-b border-white/10 px-6">
            {(["overview", "book"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm capitalize transition-all border-b-2 -mb-px ${activeTab === tab
                  ? "border-[#f4a261] text-[#f4a261] font-medium"
                  : "border-transparent text-white/50 hover:text-white"
                  }`}
              >
                {tab === "book" ? "Book This Experience" : "Overview"}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === "overview" ? (
                <motion.div key="ov" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-8">
                  {/* About */}
                  <div>
                    <h3 className="text-xl font-medium text-white mb-3">About This Experience</h3>
                    <p className="text-white/60 leading-relaxed">{experience.longDescription}</p>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h3 className="text-xl font-medium text-white mb-4">Highlights</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {experience.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#f4a261] to-[#e76f51] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm text-white/80">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* What's Included */}
                  <div>
                    <h3 className="text-xl font-medium text-white mb-4">What's Included</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {experience.includes.map((inc) => (
                        <div key={inc} className="flex items-center gap-2 text-sm text-white/70">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2a9d8f] shrink-0" />
                          {inc}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: "Location", value: experience.location },
                      { label: "Country", value: experience.country },
                      { label: "Duration", value: experience.duration },
                      { label: "Group Size", value: experience.groupSize },
                      { label: "Difficulty", value: experience.difficulty },
                      { label: "Availability", value: experience.availability },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                        <div className="text-xs text-white/40 mb-1">{label}</div>
                        <div className="text-sm font-medium text-white">{value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {experience.tags.map((tag) => (
                      <span key={tag} className="px-4 py-1.5 rounded-full text-sm bg-[#f4a261]/20 text-[#f4a261]">{tag}</span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab("book")}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white flex items-center justify-center gap-2"
                  >
                    Book This Experience — {experience.price} / person
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div key="bk" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                  <AnimatePresence mode="wait">
                    {bookingSuccess ? (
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
                          className="w-20 h-20 rounded-full bg-gradient-to-br from-[#f4a261] to-[#e76f51] flex items-center justify-center mx-auto mb-6"
                        >
                          <CheckCircle2 className="w-10 h-10 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-medium text-white mb-2">Booking Confirmed!</h3>
                        <p className="text-white/50 mb-8 max-w-sm mx-auto">
                          Your booking for <strong className="text-white">{experience.title}</strong> has been received. We'll send a confirmation to {email} within minutes.
                        </p>
                        <div className="bg-white/5 rounded-2xl p-5 text-sm text-left max-w-sm mx-auto space-y-3 border border-white/10">
                          <div className="flex justify-between">
                            <span className="text-white/40">Experience</span>
                            <span className="text-white font-medium">{experience.title}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/40">Date</span>
                            <span className="text-white font-medium">{bookingDate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/40">Guests</span>
                            <span className="text-white font-medium">{guests}</span>
                          </div>
                          <div className="flex justify-between pt-3 border-t border-white/10">
                            <span className="text-white/40">Total</span>
                            <span className="text-[#f4a261] font-medium text-lg">${totalPrice.toLocaleString()}</span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onSubmit={handleBook}
                        className="space-y-5"
                      >
                        {/* Price summary */}
                        <div className="bg-gradient-to-r from-[#f4a261]/20 to-[#e76f51]/20 rounded-2xl p-4 border border-[#f4a261]/20">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-sm font-medium text-white">{experience.title}</div>
                              <div className="text-xs text-white/40 mt-0.5">{experience.location}, {experience.country}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xl text-[#f4a261] font-medium">${totalPrice.toLocaleString()}</div>
                              <div className="text-xs text-white/40">for {guests} guest{guests > 1 ? "s" : ""}</div>
                            </div>
                          </div>
                        </div>

                        {/* Date */}
                        <div>
                          <label className="text-xs text-white/50 mb-1.5 block">Experience Date *</label>
                          <div className="flex items-center gap-2 border border-white/10 rounded-xl px-4 py-3 focus-within:border-[#f4a261] transition-colors bg-white/5">
                            <Calendar className="w-4 h-4 text-white/40" />
                            <input
                              type="date"
                              value={bookingDate}
                              onChange={(e) => setBookingDate(e.target.value)}
                              required
                              min={new Date().toISOString().split("T")[0]}
                              className="outline-none w-full text-sm bg-transparent text-white"
                            />
                          </div>
                        </div>

                        {/* Guests */}
                        <div>
                          <label className="text-xs text-white/50 mb-1.5 block">Number of Guests</label>
                          <div className="flex items-center gap-3 border border-white/10 rounded-xl px-4 py-3 focus-within:border-[#f4a261] transition-colors bg-white/5">
                            <Users className="w-4 h-4 text-white/40" />
                            <select
                              value={guests}
                              onChange={(e) => setGuests(Number(e.target.value))}
                              className="outline-none w-full text-sm bg-transparent text-white cursor-pointer"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                <option key={n} value={n} className="bg-[#111111]">
                                  {n} {n === 1 ? "Guest" : "Guests"} — ${(experience.priceValue * n).toLocaleString()}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-white/50 mb-1.5 block">Full Name *</label>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Your name"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-white/10 outline-none focus:border-[#f4a261] transition-colors text-sm bg-white/5 text-white placeholder-white/30"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-white/50 mb-1.5 block">Email *</label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="your@email.com"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-white/10 outline-none focus:border-[#f4a261] transition-colors text-sm bg-white/5 text-white placeholder-white/30"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs text-white/50 mb-1.5 block">Phone (optional)</label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-3 rounded-xl border border-white/10 outline-none focus:border-[#f4a261] transition-colors text-sm bg-white/5 text-white placeholder-white/30"
                          />
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white flex items-center justify-center gap-2 text-base font-medium"
                        >
                          Confirm Booking — ${totalPrice.toLocaleString()}
                        </motion.button>

                        <p className="text-xs text-center text-white/30">
                          Free cancellation up to 48 hours before the experience date.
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
