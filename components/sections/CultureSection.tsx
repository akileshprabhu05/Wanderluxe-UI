"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { culturalExperiences, type CulturalExperience } from "@/data/culture";
import CultureDetailModal from "@/components/modals/CultureDetailModal";
import BookingModal from "@/components/modals/BookingModal";

export default function CultureSection() {
  const [selectedExperience, setSelectedExperience] = useState<CulturalExperience | null>(null);

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#e76f51] text-sm uppercase tracking-wider mb-2 block font-semibold">
            Immersive Culture
          </span>
          <h2 className="text-4xl sm:text-5xl mb-4 text-[#0a0a0a] font-bold">
            Local Experiences & Traditions
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Connect with authentic local culture through curated experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {culturalExperiences.map((experience, index) => (
            <div key={experience.id} onClick={() => setSelectedExperience(experience)}>
              <CultureCard
                experience={experience}
                index={index}
                onJoin={(e) => {
                  e.stopPropagation();
                  setSelectedExperience(experience);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <CultureDetailModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />

      <BookingModal />
    </section>
  );
}

function CultureCard({
  experience,
  index,
  onJoin,
}: {
  experience: CulturalExperience;
  index: number;
  onJoin: (e: React.MouseEvent) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border border-black/5">
        <div className="md:flex">
          <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full"
            >
              <ImageWithFallback
                src={experience.image}
                alt={experience.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#0d3b66]">
              ${experience.price} / person
            </div>
          </div>

          <div className="md:w-3/5 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm text-[#666666] mb-2 font-medium">
                <MapPin className="w-4 h-4 text-[#e76f51]" />
                <span>{experience.location}, {experience.country}</span>
              </div>

              <h3 className="text-xl font-bold mb-2 text-[#0a0a0a] group-hover:text-[#0d3b66] transition-colors">
                {experience.title}
              </h3>

              <p className="text-xs text-[#666666] mb-4 line-clamp-2">{experience.description}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-xs text-[#666666]">
                  <Calendar className="w-4 h-4 text-[#0d3b66]" />
                  <span>{experience.date}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#666666]">
                  <Clock className="w-4 h-4 text-[#0d3b66]" />
                  <span>{experience.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#666666] col-span-2">
                  <Users className="w-4 h-4 text-[#0d3b66]" />
                  <span>Max {experience.attendees} participants</span>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onJoin}
              className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white text-xs font-medium shadow-md"
            >
              Join Experience
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
