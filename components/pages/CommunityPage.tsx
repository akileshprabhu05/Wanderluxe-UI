"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Heart, MessageCircle, Share2, MapPin, Camera, Users, PenLine } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { stories as initialStories, Story } from "@/data/community";
import StoryDetailModal from "@/components/modals/StoryDetailModal";
import CreateStoryModal from "@/components/modals/CreateStoryModal";
import { toast } from "sonner";

const communityStats = [
  { icon: Users, value: "50k+", label: "Active Travelers" },
  { icon: Camera, value: "120k+", label: "Stories Shared" },
  { icon: MapPin, value: "180+", label: "Countries Covered" },
  { icon: Heart, value: "2M+", label: "Likes Given" },
] as const;

export default function CommunityPage() {
  const [storyList, setStoryList] = useState<Story[]>(initialStories);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleStoryCreated = (newStory: Story) => {
    setStoryList((prev) => [newStory, ...prev]);
  };

  const handleShareStoryClick = (e: React.MouseEvent, story: Story) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(window.location.href);
    toast.success(`Copied story link by ${story.author}!`);
  };

  return (
    <SiteShell>
      <PageHero
        eyebrow="Travel Stories"
        title="Community"
        highlight="Adventures"
        description="Real stories from real travelers sharing their extraordinary journeys — inspire others and discover your next destination."
        image="https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Travel community adventure"
        stats={[
          { value: "50k+", label: "Members" },
          { value: "120k+", label: "Stories" },
          { value: "180+", label: "Countries" },
          { value: "2M+", label: "Interactions" },
        ]}
      />

      <section className="py-20 px-4 bg-gradient-to-b from-[#f5f1ed] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {communityStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 rounded-3xl bg-white shadow-lg border border-black/5"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0d3b66]/10 to-[#2a9d8f]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-[#0d3b66]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#0a0a0a] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-[#666666]">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-16"
          >
            <div>
              <span className="text-[#2a9d8f] text-sm uppercase tracking-wider mb-2 block font-semibold">
                Latest Stories
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#0a0a0a] font-bold">
                From Our Travelers
              </h2>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCreateModalOpen(true)}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white flex items-center gap-2 font-medium shadow-md text-sm"
            >
              <Camera className="w-4 h-4" />
              <span>Share Your Story</span>
            </motion.button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {storyList.map((story, index) => (
              <motion.article
                key={story.id || `${story.author}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedStory(story)}
                className="group cursor-pointer"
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
                        <h4 className="text-sm font-semibold text-[#0a0a0a]">
                          {story.author}
                        </h4>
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
                      <div className="flex items-center gap-1 text-[#666666] hover:text-[#e76f51] transition-colors">
                        <Heart className="w-4 h-4" />
                        <span className="text-xs font-semibold">
                          {story.likes.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[#666666] hover:text-[#0d3b66] transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-xs font-semibold">
                          {story.commentList?.length || story.commentsCount}
                        </span>
                      </div>
                      <button
                        onClick={(e) => handleShareStoryClick(e, story)}
                        className="flex items-center gap-1 text-[#666666] hover:text-[#2a9d8f] transition-colors ml-auto"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-medium text-[#0a0a0a] line-clamp-2 mb-1">
                      {story.caption}
                    </p>
                    <p className="text-[10px] text-[#666666]">{story.timeAgo}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-[#0a0a0a] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#f4a261] to-[#e76f51] flex items-center justify-center mx-auto mb-8">
              <PenLine className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Share Your Story</h2>
            <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
              Join thousands of travelers inspiring the world with their luxury
              adventures. Your next journey could be someone&apos;s dream destination.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCreateModalOpen(true)}
              className="px-10 py-4 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white inline-flex items-center gap-2 text-lg font-medium shadow-lg"
            >
              <Camera className="w-5 h-5" />
              Start Sharing Now
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Story Detail Modal */}
      <StoryDetailModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />

      {/* Create Story Modal */}
      <CreateStoryModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onStoryCreated={handleStoryCreated}
      />
    </SiteShell>
  );
}
