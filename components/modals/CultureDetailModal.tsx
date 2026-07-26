"use client";

import { motion, AnimatePresence } from "motion/react";
import {
  X,
  MapPin,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  Sparkles,
  Map,
  ShieldCheck,
} from "lucide-react";
import { CulturalExperience } from "@/data/culture";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { useBookingStore } from "@/store/useBookingStore";

interface CultureDetailModalProps {
  experience: CulturalExperience | null;
  onClose: () => void;
}

export default function CultureDetailModal({
  experience,
  onClose,
}: CultureDetailModalProps) {
  const openBookingModal = useBookingStore((s) => s.openBookingModal);

  if (!experience) return null;

  const handleBook = () => {
    onClose();
    openBookingModal({
      itemId: experience.id,
      itemTitle: experience.title,
      itemCategory: "CULTURE",
      image: experience.image,
      startDate: new Date().toISOString().split("T")[0],
      guests: 2,
      selectedOption: "Standard Participant Ticket",
      pricePerUnit: experience.price,
      tax: Math.round(experience.price * 0.1),
      totalPrice: Math.round(experience.price * 2 * 1.1),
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
            {/* Hero Image */}
            <div className="relative h-72 sm:h-80 w-full bg-black">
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
                <h2 className="text-2xl sm:text-3xl font-bold">{experience.title}</h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#f5f1ed]">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#0d3b66]" />
                  <div>
                    <div className="text-xs text-[#666666]">Schedule</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {experience.date}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#0d3b66]" />
                  <div>
                    <div className="text-xs text-[#666666]">Duration</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      {experience.duration}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-[#0d3b66]" />
                  <div>
                    <div className="text-xs text-[#666666]">Group Limit</div>
                    <div className="text-xs font-semibold text-[#0a0a0a]">
                      Max {experience.attendees} guests
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#f4a261]" />
                  <div>
                    <div className="text-xs text-[#666666]">Price / Person</div>
                    <div className="text-sm font-bold text-[#0d3b66]">
                      ${experience.price}
                    </div>
                  </div>
                </div>
              </div>

              {/* Host Card */}
              {experience.host && (
                <div className="p-5 rounded-2xl bg-gradient-to-r from-[#0d3b66]/5 to-[#2a9d8f]/5 border border-black/5 flex items-center gap-4">
                  <img
                    src={experience.host.avatar}
                    alt={experience.host.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#0d3b66]/20"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#2a9d8f] uppercase tracking-wider">
                      Hosted by {experience.host.role}
                    </div>
                    <h4 className="font-semibold text-[#0a0a0a]">
                      {experience.host.name}
                    </h4>
                    <p className="text-xs text-[#666666] mt-0.5">
                      {experience.host.bio}
                    </p>
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold text-[#0a0a0a] mb-2">
                  Experience Highlights
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed">
                  {experience.longDescription || experience.description}
                </p>
              </div>

              {/* Timeline Itinerary */}
              {experience.itinerary && experience.itinerary.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-[#0a0a0a] mb-4">
                    Curated Itinerary
                  </h3>
                  <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#0d3b66]/20">
                    {experience.itinerary.map((step, idx) => (
                      <div key={idx} className="relative pl-8">
                        <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#0d3b66] border-2 border-white ring-2 ring-[#0d3b66]/20" />
                        <div className="text-xs font-bold text-[#0d3b66]">
                          {step.time}
                        </div>
                        <h4 className="font-semibold text-sm text-[#0a0a0a]">
                          {step.title}
                        </h4>
                        <p className="text-xs text-[#666666] mt-0.5">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Included Items */}
              {experience.includedItems && (
                <div>
                  <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3">
                    What&apos;s Included
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {experience.includedItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-[#0a0a0a]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Meeting Point */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60 text-xs space-y-1">
                <div className="flex items-center gap-2 font-semibold text-[#0a0a0a]">
                  <Map className="w-4 h-4 text-[#0d3b66]" />
                  <span>Meeting Point:</span>
                </div>
                <div className="text-[#666666] pl-6">{experience.meetingPoint}</div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="p-6 bg-white border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#666666]">Per Person Ticket</div>
              <div className="text-2xl font-bold text-[#0a0a0a]">
                ${experience.price}
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBook}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white font-medium flex items-center justify-center gap-2 shadow-lg"
            >
              <Sparkles className="w-5 h-5 text-[#f4a261]" />
              <span>Reserve Cultural Tour</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
