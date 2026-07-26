"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Star,
  MapPin,
  Check,
  Calendar,
  Clock,
  ShieldAlert,
  Users,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Resort, RoomType } from "@/data/resorts";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { useBookingStore } from "@/store/useBookingStore";

interface ResortDetailModalProps {
  resort: Resort | null;
  onClose: () => void;
}

export default function ResortDetailModal({
  resort,
  onClose,
}: ResortDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const openBookingModal = useBookingStore((s) => s.openBookingModal);

  if (!resort) return null;

  const currentRoom = selectedRoom || resort.roomTypes[0] || {
    id: resort.id,
    name: "Standard Suite",
    pricePerNight: resort.price,
    capacity: 2,
    sizeSqFt: 850,
    bedType: "King Bed",
    image: resort.image,
    description: resort.description,
  };

  const handleReserve = () => {
    onClose();
    openBookingModal({
      itemId: resort.id,
      itemTitle: `${resort.name} - ${currentRoom.name}`,
      itemCategory: "RESORT",
      image: currentRoom.image || resort.image,
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0],
      guests: currentRoom.capacity,
      selectedOption: currentRoom.name,
      pricePerUnit: currentRoom.pricePerNight,
      tax: Math.round(currentRoom.pricePerNight * 0.12),
      totalPrice: Math.round(currentRoom.pricePerNight * 3 * 1.12),
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors backdrop-blur-md"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content Scrollable Area */}
          <div className="overflow-y-auto flex-1">
            {/* Gallery / Hero */}
            <div className="relative h-80 sm:h-96 w-full bg-black">
              <ImageWithFallback
                src={resort.gallery[activeImageIndex] || resort.image}
                alt={resort.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Next/Prev buttons */}
              {resort.gallery.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? resort.gallery.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === resort.gallery.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Title & Badge on Hero */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 text-sm text-[#f4a261] mb-2 font-medium">
                  <MapPin className="w-4 h-4" />
                  <span>{resort.location}, {resort.country}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold mb-2">
                  {resort.name}
                </h2>
                <p className="text-white/80 text-sm max-w-2xl">{resort.tagline}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Quick Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#f5f1ed]">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#f4a261] text-[#f4a261]" />
                  <span className="font-semibold text-lg">{resort.rating}</span>
                  <span className="text-sm text-[#666666]">
                    ({resort.reviews} verified reviews)
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm text-[#666666]">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0d3b66]" />
                    <span>Check-in: {resort.checkInTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#0d3b66]" />
                    <span>Check-out: {resort.checkOutTime}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold text-[#0a0a0a] mb-3">
                  About the Property
                </h3>
                <p className="text-[#666666] leading-relaxed">
                  {resort.longDescription || resort.description}
                </p>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-xl font-semibold text-[#0a0a0a] mb-4">
                  Exclusive Amenities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {resort.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-black/5 shadow-sm text-sm text-[#0a0a0a]"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#2a9d8f]" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Room Types Selection */}
              {resort.roomTypes && resort.roomTypes.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-[#0a0a0a] mb-4">
                    Select Accommodations
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {resort.roomTypes.map((room) => {
                      const isSelected = currentRoom.id === room.id;
                      return (
                        <div
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                            isSelected
                              ? "border-[#0d3b66] bg-[#0d3b66]/5 shadow-md"
                              : "border-black/10 hover:border-black/20"
                          }`}
                        >
                          <div className="h-40 rounded-xl overflow-hidden mb-3">
                            <ImageWithFallback
                              src={room.image}
                              alt={room.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-lg text-[#0a0a0a]">
                              {room.name}
                            </h4>
                            <div className="text-lg font-bold text-[#0d3b66]">
                              ${room.pricePerNight}
                              <span className="text-xs font-normal text-[#666666]">
                                /night
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-[#666666] mb-3">
                            {room.description}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-[#666666]">
                            <div className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" />
                              <span>{room.capacity} Guests</span>
                            </div>
                            <span>•</span>
                            <span>{room.sizeSqFt} sq ft</span>
                            <span>•</span>
                            <span>{room.bedType}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Cancellation policy */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 text-amber-900 border border-amber-200/50 text-sm">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Cancellation Policy: </span>
                  {resort.cancellationPolicy}
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="p-6 bg-white border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#666666]">Selected Room Rate</div>
              <div className="text-2xl font-bold text-[#0a0a0a]">
                ${currentRoom.pricePerNight}
                <span className="text-sm font-normal text-[#666666]">
                  {" "}
                  / night
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReserve}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
            >
              <Sparkles className="w-5 h-5" />
              <span>Reserve Room Now</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
