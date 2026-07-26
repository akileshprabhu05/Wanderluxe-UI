"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Star, MapPin, Sparkles, Users } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { resorts, type Resort } from "@/data/resorts";
import ResortDetailModal from "@/components/modals/ResortDetailModal";
import BookingModal from "@/components/modals/BookingModal";
import { useBookingStore } from "@/store/useBookingStore";
import DatePicker from "@/components/ui/DatePicker";
import SelectDropdown from "@/components/ui/SelectDropdown";

const guestOptions = [
  { value: "1", label: "1 Guest" },
  { value: "2", label: "2 Guests" },
  { value: "3", label: "3 Guests" },
  { value: "4", label: "4 Guests" },
  { value: "5", label: "5 Guests" },
  { value: "6", label: "6 Guests" },
];

export default function LuxuryResorts() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [selectedResort, setSelectedResort] = useState<Resort | null>(null);

  const openBookingModal = useBookingStore((s) => s.openBookingModal);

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
    <section className="py-24 px-4 bg-gradient-to-b from-white to-[#f5f1ed]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#0d3b66] text-sm uppercase tracking-wider mb-2 block font-semibold">
            Luxury Accommodations
          </span>
          <h2 className="text-4xl sm:text-5xl mb-4 text-[#0a0a0a] font-bold">
            Premium Resorts & Villas
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Handpicked luxury stays with world-class amenities and breathtaking views
          </p>
        </motion.div>

        {/* Search Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 bg-white rounded-3xl p-6 shadow-xl border border-black/5"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
            <div className="flex items-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedResort(resorts[0])}
                className="w-full bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white px-6 py-3 rounded-xl font-medium text-sm shadow-md"
              >
                Search Availability
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {resorts.map((resort, index) => (
            <div key={resort.id} onClick={() => setSelectedResort(resort)}>
              <ResortCard
                resort={resort}
                index={index}
                onReserve={(e) => handleQuickReserve(e, resort)}
              />
            </div>
          ))}
        </div>
      </div>

      <ResortDetailModal
        resort={selectedResort}
        onClose={() => setSelectedResort(null)}
      />

      <BookingModal />
    </section>
  );
}

function ResortCard({
  resort,
  index,
  onReserve,
}: {
  resort: Resort;
  index: number;
  onReserve: (e: React.MouseEvent) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group flex flex-col justify-between h-full"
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

          <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <Star className="w-4 h-4 fill-[#f4a261] text-[#f4a261]" />
            <span className="text-sm font-medium">
              {resort.rating} ({resort.reviews})
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold mb-1 text-[#0a0a0a] group-hover:text-[#0d3b66] transition-colors">
            {resort.name}
          </h3>
          <div className="flex items-center gap-1 text-[#666666] text-sm mb-3 font-medium">
            <MapPin className="w-4 h-4 text-[#2a9d8f]" />
            <span>{resort.location}, {resort.country}</span>
          </div>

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
            onClick={onReserve}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-xs font-semibold shadow-md disabled:opacity-50"
            disabled={!resort.availability}
          >
            {resort.availability ? "Reserve" : "Waitlist"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
