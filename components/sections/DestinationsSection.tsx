"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { MapPin, Star, ArrowRight, Clock } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { destinations, type Destination } from "@/data/destinations";
import DestinationDetailModal from "@/components/modals/DestinationDetailModal";

export default function DestinationsSection() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f4a261] text-sm uppercase tracking-wider mb-2 block font-semibold">
            Explore the World
          </span>
          <h2 className="text-4xl sm:text-5xl mb-4 text-[#0a0a0a] font-bold">
            Curated Destinations
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Handpicked luxury experiences across the globe&apos;s most breathtaking locations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.slice(0, 6).map((destination, index) => (
            <div key={destination.id} onClick={() => setSelectedDestination(destination)}>
              <DestinationCard
                destination={destination}
                index={index}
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
          <Link href="/destinations">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white inline-flex items-center gap-2 cursor-pointer font-medium shadow-md"
            >
              Explore All Destinations
              <ArrowRight className="w-5 h-5" />
            </motion.span>
          </Link>
        </motion.div>
      </div>

      <DestinationDetailModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
      />
    </section>
  );
}

function DestinationCard({
  destination,
  index,
}: {
  destination: Destination;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-3xl aspect-[4/5] mb-4">
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        >
          <ImageWithFallback
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium">
          {destination.category}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-[#f4a261]" />
            <span className="text-sm opacity-90">{destination.country}</span>
          </div>
          <h3 className="text-2xl font-semibold mb-3">{destination.name}</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-[#f4a261] text-[#f4a261]" />
              <span className="text-sm font-medium">
                {destination.rating} ({destination.reviews})
              </span>
            </div>
            <div className="text-xl font-bold">{destination.price}</div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-[#666666] px-1 mt-2 font-medium">
        <Clock className="w-3.5 h-3.5" />
        <span>{destination.duration}</span>
      </div>
    </motion.div>
  );
}
