"use client";

import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Star,
  MapPin,
  Clock,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { Experience } from "@/data/experiences";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { useBookingStore } from "@/store/useBookingStore";

interface ExperienceDetailModalProps {
  experience: Experience | null;
  onClose: () => void;
}

export default function ExperienceDetailModal({
  experience,
  onClose,
}: ExperienceDetailModalProps) {
  const openBookingModal = useBookingStore((s) => s.openBookingModal);

  if (!experience) return null;

  const handleBook = () => {
    onClose();
    openBookingModal({
      itemId: experience.id,
      itemTitle: experience.title,
      itemCategory: "EXPERIENCE",
      image: experience.image,
      startDate: new Date().toISOString().split("T")[0],
      guests: 2,
      selectedOption: "Curated Adventure Ticket",
      pricePerUnit: experience.priceValue,
      tax: Math.round(experience.priceValue * 0.1),
      totalPrice: Math.round(experience.priceValue * 2 * 1.1),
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
            <div className="relative h-72 sm:h-96 w-full bg-black">
              <ImageWithFallback
                src={experience.image}
                alt={experience.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 text-sm text-[#f4a261] mb-2 font-medium">
                  <MapPin className="w-4 h-4" />
                  <span>{experience.location}, {experience.country}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold mb-2">
                  {experience.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#f5f1ed]">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#f4a261] text-[#f4a261]" />
                  <div>
                    <div className="text-xs text-[#666666]">Rating</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {experience.rating} ({experience.reviewCount})
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#0d3b66]" />
                  <div>
                    <div className="text-xs text-[#666666]">Duration</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {experience.duration}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#2a9d8f]" />
                  <div>
                    <div className="text-xs text-[#666666]">Difficulty</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {experience.difficulty}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#e76f51]" />
                  <div>
                    <div className="text-xs text-[#666666]">Price</div>
                    <div className="text-sm font-bold text-[#0d3b66]">
                      {experience.price}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3">
                  Overview
                </h3>
                <p className="text-[#666666] leading-relaxed text-sm">
                  {experience.longDescription || experience.description}
                </p>
              </div>

              {experience.highlights && (
                <div>
                  <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3">
                    Experience Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {experience.highlights.map((h, i) => (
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
              <div className="text-xs text-[#666666]">Experience Rate</div>
              <div className="text-2xl font-bold text-[#0a0a0a]">
                {experience.price}
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBook}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white font-medium flex items-center justify-center gap-2 shadow-lg"
            >
              <Sparkles className="w-5 h-5" />
              <span>Book Experience Now</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
