"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, MapPin, Users, Clock, Globe, BookOpen } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { culturalExperiences, CulturalExperience } from "@/data/culture";
import CultureDetailModal from "@/components/modals/CultureDetailModal";
import BookingModal from "@/components/modals/BookingModal";

const heritagePillars = [
  {
    icon: Globe,
    title: "Authentic Connections",
    description:
      "Meet local artisans, chefs, and guides who share generations of knowledge.",
  },
  {
    icon: BookOpen,
    title: "Living History",
    description:
      "Walk through ancient temples, historic districts, and UNESCO heritage sites.",
  },
  {
    icon: Users,
    title: "Community Impact",
    description:
      "Every experience supports local communities and preserves cultural traditions.",
  },
] as const;

export default function CulturePage() {
  const [selectedExperience, setSelectedExperience] =
    useState<CulturalExperience | null>(null);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Immersive Culture"
        title="Local Experiences"
        highlight="& Traditions"
        description="Connect with authentic local culture through curated experiences that go beyond sightseeing — into the heart of every destination."
        image="https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Cultural temple architecture"
        stats={[
          { value: "80+", label: "Cultural Tours" },
          { value: "25", label: "Countries" },
          { value: "500+", label: "Local Guides" },
          { value: "98%", label: "Satisfaction" },
        ]}
      />

      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#e76f51] text-sm uppercase tracking-wider mb-2 block font-semibold">
              Curated Experiences
            </span>
            <h2 className="text-4xl sm:text-5xl text-[#0a0a0a] mb-4 font-semibold">
              Journey Into Tradition
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              Hand-selected cultural immersions designed for thoughtful travelers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {culturalExperiences.map((experience, index) => (
              <motion.article
                key={experience.id || experience.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedExperience(experience)}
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
                          <span>
                            {experience.location}, {experience.country}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-[#0a0a0a] group-hover:text-[#0d3b66] transition-colors">
                          {experience.title}
                        </h3>
                        <p className="text-xs text-[#666666] mb-4 line-clamp-2">
                          {experience.description}
                        </p>
                        <div className="grid grid-cols-2 gap-3 mb-4">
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
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedExperience(experience);
                        }}
                        className="mt-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white font-medium text-sm shadow-md"
                      >
                        Join Experience
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-gradient-to-b from-[#f5f1ed] to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#0d3b66] text-sm uppercase tracking-wider mb-2 block font-semibold">
              Our Philosophy
            </span>
            <h2 className="text-4xl sm:text-5xl text-[#0a0a0a] mb-4 font-semibold">
              Travel With Purpose
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {heritagePillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 rounded-3xl bg-white shadow-lg border border-black/5 text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0d3b66] to-[#2a9d8f] flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-[#0a0a0a]">
                    {pillar.title}
                  </h3>
                  <p className="text-[#666666] text-sm">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CultureDetailModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />

      <BookingModal />
    </SiteShell>
  );
}
