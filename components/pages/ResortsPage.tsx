"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Star, MapPin, Sparkles, Search, Users } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { resorts, Resort } from "@/data/resorts";
import ResortDetailModal from "@/components/modals/ResortDetailModal";
import BookingModal from "@/components/modals/BookingModal";
import { useBookingStore } from "@/store/useBookingStore";
import DatePicker from "@/components/ui/DatePicker";
import SelectDropdown from "@/components/ui/SelectDropdown";

const amenityShowcase = [
  { label: "Infinity Pools", count: "85+" },
  { label: "Private Spas", count: "120+" },
  { label: "Michelin Dining", count: "40+" },
  { label: "Butler Service", count: "60+" },
] as const;

const guestOptions = [
  { value: "1", label: "1 Guest" },
  { value: "2", label: "2 Guests" },
  { value: "3", label: "3 Guests" },
  { value: "4", label: "4 Guests" },
  { value: "5", label: "5 Guests" },
  { value: "6", label: "6 Guests" },
];

export default function ResortsPage() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedResort, setSelectedResort] = useState<Resort | null>(null);

  const openBookingModal = useBookingStore((s) => s.openBookingModal);

  const filteredResorts = useMemo(() => {
    return resorts.filter((resort) => {
      const matchesSearch =
        !searchQuery ||
        resort.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resort.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resort.country.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery]);

  const handleQuickReserve = (e: React.MouseEvent, resort: Resort) => {
    e.stopPropagation();
    openBookingModal({
      itemId: resort.id,
      itemTitle: `${resort.name} (${resort.location})`,
      itemCategory: "RESORT",
      image: resort.image,
      startDate: checkIn || new Date().toISOString().split("T")[0],
      endDate: checkOut || new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0],
      guests: Number(guests),
      selectedOption: resort.roomTypes[0]?.name || "Standard Luxury Suite",
      pricePerUnit: resort.price,
      tax: Math.round(resort.price * 0.12),
      totalPrice: Math.round(resort.price * 3 * 1.12),
    });
  };

  return (
    <SiteShell>
      <PageHero
        eyebrow="Luxury Accommodations"
        title="Premium Resorts"
        highlight="& Villas"
        description="Handpicked luxury stays with world-class amenities, breathtaking views, and impeccable service at every turn."
        image="https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Luxury resort interior"
        stats={[
          { value: "150+", label: "Luxury Properties" },
          { value: "5★", label: "Avg. Rating" },
          { value: "24/7", label: "Concierge" },
          { value: "100%", label: "Verified Stays" },
        ]}
      />

      <section className="py-16 px-4 bg-gradient-to-b from-white to-[#f5f1ed]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-black/5"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#0d3b66]" />
                <h2 className="text-xl font-semibold text-[#0a0a0a]">Find Your Perfect Stay</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm text-[#666666] mb-2 block font-medium">
                  Destination / Resort Name
                </label>
                <div className="flex items-center gap-2 border border-black/10 rounded-xl px-4 py-3 bg-white">
                  <Search className="w-4 h-4 text-[#666666]" />
                  <input
                    type="text"
                    placeholder="Search location or resort..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="outline-none w-full text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-[#666666] mb-2 block font-medium">
                  Check-in Date
                </label>
                <DatePicker
                  value={checkIn}
                  onChange={setCheckIn}
                  placeholder="Check-in"
                />
              </div>
              <div>
                <label className="text-sm text-[#666666] mb-2 block font-medium">
                  Check-out Date
                </label>
                <DatePicker
                  value={checkOut}
                  onChange={setCheckOut}
                  placeholder="Check-out"
                />
              </div>
              <div>
                <label className="text-sm text-[#666666] mb-2 block font-medium">
                  Guests
                </label>
                <SelectDropdown
                  value={guests}
                  onChange={setGuests}
                  options={guestOptions}
                  icon={Users}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 bg-[#f5f1ed]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredResorts.map((resort, index) => (
              <motion.article
                key={resort.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                onClick={() => setSelectedResort(resort)}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-72 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={resort.image}
                        alt={resort.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="absolute top-4 right-4">
                      {resort.availability ? (
                        <div className="bg-emerald-600/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium">
                          Available
                        </div>
                      ) : (
                        <div className="bg-rose-600/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium">
                          Fully Booked
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                      <Star className="w-4 h-4 fill-[#f4a261] text-[#f4a261]" />
                      <span className="text-sm font-medium text-[#0a0a0a]">
                        {resort.rating} ({resort.reviews})
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1 text-[#0a0a0a] group-hover:text-[#0d3b66] transition-colors">
                      {resort.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[#666666] text-sm mb-3 font-medium">
                      <MapPin className="w-4 h-4 text-[#2a9d8f]" />
                      <span>{resort.location}, {resort.country}</span>
                    </div>
                    <p className="text-xs text-[#666666] line-clamp-2 mb-4">
                      {resort.tagline || resort.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {resort.amenities.slice(0, 4).map((amenity) => (
                        <div
                          key={amenity}
                          className="flex items-center gap-2 text-xs text-[#666666]"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0d3b66]" />
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="flex items-center justify-between pt-4 border-t border-black/5">
                    <div className="text-2xl font-bold text-[#0a0a0a]">
                      ${resort.price}
                      <span className="text-xs font-normal text-[#666666]">/night</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => handleQuickReserve(e, resort)}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-sm font-medium shadow-md disabled:opacity-50"
                      disabled={!resort.availability}
                    >
                      {resort.availability ? "Reserve Now" : "Waitlist"}
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#0d3b66] text-sm uppercase tracking-wider mb-2 block font-semibold">
              World-Class Amenities
            </span>
            <h2 className="text-4xl sm:text-5xl text-[#0a0a0a] mb-4 font-semibold">
              Every Detail, Perfected
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Our partner properties offer an unmatched standard of luxury and comfort
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {amenityShowcase.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-3xl bg-gradient-to-br from-[#0d3b66]/5 to-[#2a9d8f]/5 border border-black/5"
              >
                <div className="text-3xl sm:text-4xl font-bold text-[#0d3b66] mb-2">
                  {item.count}
                </div>
                <div className="text-sm font-medium text-[#666666]">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ResortDetailModal
        resort={selectedResort}
        onClose={() => setSelectedResort(null)}
      />

      <BookingModal />
    </SiteShell>
  );
}
