"use client";

import { motion } from "motion/react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image: string;
  imageAlt: string;
  stats?: { value: string; label: string }[];
}

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  stats,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[55vh] lg:min-h-[60vh] w-full overflow-hidden flex items-end">
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30 z-10" />

      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0"
      >
        <ImageWithFallback
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-[#f4a261] text-sm uppercase tracking-wider mb-4 block">
            {eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-white mb-6 leading-tight">
            {title}
            {highlight && (
              <>
                <br />
                <span className="bg-gradient-to-r from-[#f4a261] via-[#e76f51] to-[#f4a261] bg-clip-text text-transparent">
                  {highlight}
                </span>
              </>
            )}
          </h1>
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl">
            {description}
          </p>
        </motion.div>

        {stats && stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/15"
              >
                <div className="text-2xl sm:text-3xl font-medium text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
