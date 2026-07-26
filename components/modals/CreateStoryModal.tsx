"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Camera, MapPin, Sparkles, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { Story } from "@/data/community";

interface CreateStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStoryCreated: (story: Story) => void;
}

export default function CreateStoryModal({
  isOpen,
  onClose,
  onStoryCreated,
}: CreateStoryModalProps) {
  const [authorName, setAuthorName] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [fullStoryText, setFullStoryText] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !location || !caption) {
      toast.error("Please fill in your name, location, and story caption.");
      return;
    }

    const defaultImg =
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

    const newStoryObj: Story = {
      id: "user-story-" + Date.now(),
      author: authorName,
      avatar: "https://i.pravatar.cc/150?img=32",
      location: location,
      image: imageUrl.trim() || defaultImg,
      caption: caption,
      fullStoryText: fullStoryText || caption,
      likes: 1,
      commentsCount: 0,
      timeAgo: "Just now",
      commentList: [],
    };

    onStoryCreated(newStoryObj);
    toast.success("Your travel story has been published to the Wanderluxe community!");

    // Reset
    setAuthorName("");
    setLocation("");
    setImageUrl("");
    setCaption("");
    setFullStoryText("");
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl my-8 p-6 sm:p-8"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-[#666666] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-[#e76f51] text-xs font-bold uppercase tracking-wider mb-1">
            <Camera className="w-4 h-4" />
            <span>Community Spotlight</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0a0a0a] mb-6">
            Share Your Travel Memory
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#666666] mb-1 block">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#666666] mb-1 block">
                  Destination Location *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amalfi Coast, Italy"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-2.5 pl-9 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                  />
                  <MapPin className="w-4 h-4 text-[#666666] absolute left-3 top-3" />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#666666] mb-1 block">
                Photo Image URL (Optional)
              </label>
              <div className="relative">
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 pl-9 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                />
                <ImageIcon className="w-4 h-4 text-[#666666] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#666666] mb-1 block">
                Headline / Short Caption *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sailing through emerald waters at sunset..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#666666] mb-1 block">
                Detailed Travelogue / Story
              </label>
              <textarea
                rows={4}
                placeholder="Share what made this adventure extraordinary..."
                value={fullStoryText}
                onChange={(e) => setFullStoryText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
            >
              <Sparkles className="w-5 h-5" />
              <span>Publish Story</span>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
