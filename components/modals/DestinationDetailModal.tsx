"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Star,
  MapPin,
  Clock,
  Globe,
  Calendar,
  Users,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Destination } from "@/data/destinations";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { useBookingStore } from "@/store/useBookingStore";

interface DestinationDetailModalProps {
  destination: Destination | null;
  onClose: () => void;
}

export default function DestinationDetailModal({
  destination,
  onClose,
}: DestinationDetailModalProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const openBookingModal = useBookingStore((s) => s.openBookingModal);

  if (!destination) return null;

  const gallery = destination.gallery || [destination.image];

  const handleBook = () => {
    onClose();
    openBookingModal({
      itemId: destination.id,
      itemTitle: `${destination.name} Luxury Tour Package`,
      itemCategory: "DESTINATION",
      image: destination.image,
      startDate: new Date().toISOString().split("T")[0],
      guests: 2,
      selectedOption: "Curated Itinerary",
      pricePerUnit: destination.pricePerNight,
      tax: Math.round(destination.pricePerNight * 0.12),
      totalPrice: Math.round(destination.pricePerNight * 5 * 1.12),
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors backdrop-blur-md"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="overflow-y-auto flex-1">
            {/* Gallery / Hero */}
            <div className="relative h-72 sm:h-96 w-full bg-black">
              <ImageWithFallback
                src={gallery[activeImgIdx] || destination.image}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {gallery.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImgIdx((prev) =>
                        prev === 0 ? gallery.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImgIdx((prev) =>
                        prev === gallery.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 text-sm text-[#f4a261] mb-2 font-medium">
                  <MapPin className="w-4 h-4" />
                  <span>{destination.country} • {destination.continent}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold mb-2">
                  {destination.name}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#f5f1ed]">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#f4a261] text-[#f4a261]" />
                  <div>
                    <div className="text-xs text-[#666666]">Rating</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {destination.rating} ({destination.reviews})
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#0d3b66]" />
                  <div>
                    <div className="text-xs text-[#666666]">Suggested Stay</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {destination.duration}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#2a9d8f]" />
                  <div>
                    <div className="text-xs text-[#666666]">Climate</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {destination.climate}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#e76f51]" />
                  <div>
                    <div className="text-xs text-[#666666]">Price Rate</div>
                    <div className="text-sm font-bold text-[#0d3b66]">
                      ${destination.pricePerNight} / night
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3">
                  Overview
                </h3>
                <p className="text-[#666666] leading-relaxed text-sm">
                  {destination.longDescription || destination.description}
                </p>
              </div>

              {/* Highlights */}
              {destination.highlights && (
                <div>
                  <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3">
                    Destination Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {destination.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-[#0a0a0a]">
                        <CheckCircle2 className="w-4 h-4 text-[#2a9d8f] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="p-6 bg-white border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#666666]">Starting Package Rate</div>
              <div className="text-2xl font-bold text-[#0a0a0a]">
                ${destination.pricePerNight}
                <span className="text-xs font-normal text-[#666666]"> / night</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBook}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white font-medium flex items-center justify-center gap-2 shadow-lg"
            >
              <Sparkles className="w-5 h-5 text-[#f4a261]" />
              <span>Book Destination Package</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
