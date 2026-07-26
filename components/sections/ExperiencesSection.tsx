"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { MapPin, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { experiences, type Experience } from "@/data/experiences";
import ExperienceDetailModal from "@/components/modals/ExperienceDetailModal";

export default function ExperiencesSection() {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  return (
    <section className="py-24 px-4 bg-[#0a0a0a] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d3b66]/20 to-[#2a9d8f]/20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f4a261] text-sm uppercase tracking-wider mb-2 block font-semibold">
            Adventures Await
          </span>
          <h2 className="text-4xl sm:text-5xl mb-4 font-bold">
            Unforgettable Experiences
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            From adrenaline-pumping adventures to serene cultural immersions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.slice(0, 6).map((experience, index) => (
            <div key={experience.id} onClick={() => setSelectedExperience(experience)}>
              <ExperienceCard
                experience={experience}
                index={index}
                onBookClick={(e) => {
                  e.stopPropagation();
                  setSelectedExperience(experience);
                }}
              />
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/experiences">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white inline-flex items-center gap-2 cursor-pointer font-medium shadow-md"
            >
              Explore All Experiences
              <ArrowRight className="w-5 h-5" />
            </motion.span>
          </Link>
        </motion.div>
      </div>

      <ExperienceDetailModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}

function ExperienceCard({
  experience,
  index,
  onBookClick,
}: {
  experience: Experience;
  index: number;
  onBookClick: (e: React.MouseEvent) => void;
}) {
  const Icon = experience.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex flex-col justify-between h-full">
        <div>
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

            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2.5 rounded-xl">
              <Icon className="w-5 h-5 text-white" />
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-2 text-xs text-white/80 mb-1 font-medium">
                <span>{experience.duration}</span>
                <span>•</span>
                <span>⭐ {experience.rating}</span>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold mb-1 text-white">{experience.title}</h3>
            <div className="flex items-center gap-1 text-xs text-white/50 mb-3 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#f4a261]" />
              <span>{experience.location}, {experience.country}</span>
            </div>
            <p className="text-white/70 text-xs mb-4 line-clamp-2">
              {experience.description}
            </p>
          </div>
        </div>

        <div className="p-6 pt-0">
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <span className="text-xl font-bold text-[#f4a261]">{experience.price}</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBookClick}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-xs font-semibold shadow-sm"
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
