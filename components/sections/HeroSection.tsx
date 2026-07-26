"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Search, MapPin, Users, DollarSign, Compass } from "lucide-react";
import { useRouter } from "next/navigation";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import DatePicker from "@/components/ui/DatePicker";
import SelectDropdown from "@/components/ui/SelectDropdown";

const quickFilters = [
  { label: "Beaches", category: "Beach Escape" },
  { label: "Mountains", category: "Mountain Retreat" },
  { label: "Luxury Resorts", category: "Luxury Escape" },
  { label: "Adventure", category: "Adventure Trek" },
  { label: "Cultural Tours", category: "Cultural Experience" },
] as const;

const guestOptions = [
  { value: "1", label: "1 Guest" },
  { value: "2", label: "2 Guests" },
  { value: "3", label: "3 Guests" },
  { value: "4", label: "4+ Guests" },
];

const budgetOptions = [
  { value: "Any", label: "Any Budget" },
  { value: "1000", label: "Under $1,000" },
  { value: "2500", label: "$1k – $2.5k" },
  { value: "5000", label: "$2.5k – $5k+" },
];

const experienceTypeOptions = [
  { value: "All", label: "All Types" },
  { value: "Beach Escape", label: "Beach Escape" },
  { value: "Mountain Retreat", label: "Mountain Retreat" },
  { value: "Cultural Experience", label: "Cultural Tour" },
  { value: "Luxury Escape", label: "Luxury Escape" },
];

export default function HeroSection() {
  const [destinationQuery, setDestinationQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [budget, setBudget] = useState("Any");
  const [experienceType, setExperienceType] = useState("All");

  const router = useRouter();

  const handleSearchSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (destinationQuery.trim()) params.set("search", destinationQuery.trim());
    if (experienceType !== "All") params.set("category", experienceType);

    router.push(`/destinations?${params.toString()}`);
  };

  const handleQuickFilterClick = (category: string) => {
    router.push(`/destinations?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-10" />

      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjByZXNvcnQlMjBiZWFjaCUyMHN1bnNldCUyMG9jZWFuJTIwY2luZW1hdGljfGVufDF8fHx8MTc3OTk2NjAwMnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury beach sunset"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-medium text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Discover Your Next
            <br />
            <span className="bg-gradient-to-r from-[#f4a261] via-[#e76f51] to-[#f4a261] bg-clip-text text-transparent font-semibold">
              Extraordinary Journey
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto"
          >
            Curated luxury experiences, hidden destinations, and unforgettable
            moments crafted by AI-powered travel intelligence
          </motion.p>

          {/* Interactive Search Bar with Custom DatePicker & Dropdowns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="w-full max-w-5xl mx-auto"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="bg-white/10 backdrop-blur-2xl rounded-3xl p-4 sm:p-6 shadow-2xl border border-white/20 text-left"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
                {/* 1. Destination Text Input */}
                <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md rounded-xl px-3.5 py-3 border border-white/20 focus-within:border-[#f4a261] transition-colors">
                  <MapPin className="w-4 h-4 text-[#f4a261] shrink-0" />
                  <input
                    type="text"
                    value={destinationQuery}
                    onChange={(e) => setDestinationQuery(e.target.value)}
                    placeholder="Destination..."
                    className="bg-transparent text-white placeholder-white/60 outline-none w-full text-xs font-medium"
                  />
                </div>

                {/* 2. Custom DatePicker Component */}
                <DatePicker
                  value={selectedDate}
                  onChange={setSelectedDate}
                  placeholder="Select Date"
                  dark
                />

                {/* 3. Custom Guest SelectDropdown */}
                <SelectDropdown
                  value={guests}
                  onChange={setGuests}
                  options={guestOptions}
                  icon={Users}
                  dark
                />

                {/* 4. Custom Budget SelectDropdown */}
                <SelectDropdown
                  value={budget}
                  onChange={setBudget}
                  options={budgetOptions}
                  icon={DollarSign}
                  dark
                />

                {/* 5. Custom Experience Type SelectDropdown */}
                <SelectDropdown
                  value={experienceType}
                  onChange={setExperienceType}
                  options={experienceTypeOptions}
                  icon={Compass}
                  dark
                />

                {/* 6. Direct Search Button */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold shadow-lg shadow-cyan-900/30 col-span-1"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </motion.button>
              </div>

              {/* Quick Filter Tags */}
              <div className="flex flex-wrap gap-2 justify-center pt-2">
                {quickFilters.map((filter) => (
                  <motion.button
                    key={filter.label}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuickFilterClick(filter.category)}
                    className="px-4 py-1.5 rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/20 text-xs font-medium transition-all"
                  >
                    {filter.label}
                  </motion.button>
                ))}
              </div>
            </form>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-9 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5"
          >
            <motion.div className="w-1 h-2 bg-white/80 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
