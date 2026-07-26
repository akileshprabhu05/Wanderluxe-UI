"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Heart, MessageCircle, Share2, MapPin } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { stories, type Story } from "@/data/community";
import StoryDetailModal from "@/components/modals/StoryDetailModal";

export default function CommunitySection() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#f5f1ed] to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#2a9d8f] text-sm uppercase tracking-wider mb-2 block font-semibold">
            Travel Stories
          </span>
          <h2 className="text-4xl sm:text-5xl mb-4 text-[#0a0a0a] font-bold">
            Community Adventures
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Real stories from real travelers sharing their extraordinary journeys
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stories.map((story, index) => (
            <div key={story.id} onClick={() => setSelectedStory(story)}>
              <StoryCard story={story} index={index} />
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/community">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-white text-[#0a0a0a] border-2 border-[#0d3b66] hover:bg-[#0d3b66] hover:text-white transition-colors inline-block cursor-pointer text-sm font-medium shadow-sm"
            >
              Explore All Community Stories
            </motion.span>
          </Link>
        </motion.div>
      </div>

      <StoryDetailModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />
    </section>
  );
}

function StoryCard({ story, index }: { story: Story; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group cursor-pointer flex flex-col justify-between h-full"
    >
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow flex flex-col justify-between h-full">
        <div>
          <div className="p-4 flex items-center gap-3">
            <img
              src={story.avatar}
              alt={story.author}
              className="w-10 h-10 rounded-full object-cover border border-black/10"
            />
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-[#0a0a0a]">{story.author}</h4>
              <div className="flex items-center gap-1 text-xs text-[#666666]">
                <MapPin className="w-3 h-3 text-[#2a9d8f]" />
                <span>{story.location}</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden">
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full"
            >
              <ImageWithFallback
                src={story.image}
                alt={story.location}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1 text-[#666666]">
              <Heart className="w-4 h-4" />
              <span className="text-xs font-semibold">{story.likes.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1 text-[#666666]">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs font-semibold">
                {story.commentList?.length || story.commentsCount}
              </span>
            </div>
            <div className="ml-auto text-[#666666]">
              <Share2 className="w-4 h-4" />
            </div>
          </div>

          <p className="text-xs font-medium text-[#0a0a0a] mb-1 line-clamp-2">{story.caption}</p>
          <p className="text-[10px] text-[#666666]">{story.timeAgo}</p>
        </div>
      </div>
    </motion.div>
  );
}
