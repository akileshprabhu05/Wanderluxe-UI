"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Heart, MessageCircle, Share2, MapPin, Send, Sparkles } from "lucide-react";
import { Story, StoryComment } from "@/data/community";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

interface StoryDetailModalProps {
  story: Story | null;
  onClose: () => void;
}

export default function StoryDetailModal({
  story,
  onClose,
}: StoryDetailModalProps) {
  const [likes, setLikes] = useState<number>(story ? story.likes : 0);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [comments, setComments] = useState<StoryComment[]>(
    story ? story.commentList : []
  );
  const [newCommentText, setNewCommentText] = useState("");

  const { user, openAuthModal } = useAuthStore();

  if (!story) return null;

  const handleToggleLike = () => {
    if (isLiked) {
      setLikes((prev) => prev - 1);
      setIsLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setIsLiked(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    if (!user) {
      toast.info("Please log in to leave a comment.");
      openAuthModal("login");
      return;
    }

    const commentObj: StoryComment = {
      id: "c-new-" + Date.now(),
      author: user.name,
      avatar: user.avatar || "https://i.pravatar.cc/150?img=3",
      text: newCommentText.trim(),
      timeAgo: "Just now",
    };

    setComments((prev) => [...prev, commentObj]);
    setNewCommentText("");
    toast.success("Comment added!");
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success("Story link copied to clipboard!");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col md:flex-row"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors backdrop-blur-md"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column - Image */}
          <div className="md:w-1/2 relative bg-black min-h-[300px] md:min-h-[500px]">
            <ImageWithFallback
              src={story.image}
              alt={story.location}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
            <div className="absolute bottom-4 left-4 text-white md:hidden">
              <div className="flex items-center gap-1.5 text-xs text-[#f4a261]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{story.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column - Story & Comments */}
          <div className="md:w-1/2 flex flex-col h-full overflow-hidden bg-white">
            {/* Author Header */}
            <div className="p-4 sm:p-6 border-b border-black/5 flex items-center gap-3">
              <img
                src={story.avatar}
                alt={story.author}
                className="w-12 h-12 rounded-full object-cover border border-black/10"
              />
              <div>
                <h4 className="font-semibold text-[#0a0a0a] text-base">
                  {story.author}
                </h4>
                <div className="flex items-center gap-1 text-xs text-[#666666]">
                  <MapPin className="w-3.5 h-3.5 text-[#2a9d8f]" />
                  <span>{story.location}</span>
                  <span>•</span>
                  <span>{story.timeAgo}</span>
                </div>
              </div>
            </div>

            {/* Scrollable Story Content & Comments */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
              <div>
                <p className="text-sm text-[#0a0a0a] font-medium mb-2">
                  &ldquo;{story.caption}&rdquo;
                </p>
                <p className="text-xs text-[#666666] leading-relaxed">
                  {story.fullStoryText}
                </p>
              </div>

              {/* Action Buttons (Like / Comment count / Share) */}
              <div className="flex items-center gap-6 py-3 border-y border-black/5 text-sm">
                <button
                  onClick={handleToggleLike}
                  className={`flex items-center gap-1.5 font-medium transition-colors ${
                    isLiked ? "text-rose-600" : "text-[#666666] hover:text-rose-600"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-rose-600" : ""}`} />
                  <span>{likes.toLocaleString()} Likes</span>
                </button>
                <div className="flex items-center gap-1.5 text-[#666666]">
                  <MessageCircle className="w-5 h-5" />
                  <span>{comments.length} Comments</span>
                </div>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-[#666666] hover:text-[#0d3b66] ml-auto"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
              </div>

              {/* Comment Thread */}
              <div>
                <h5 className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-3">
                  Community Discussion
                </h5>
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2.5">
                      <img
                        src={c.avatar}
                        alt={c.author}
                        className="w-8 h-8 rounded-full object-cover mt-0.5 shrink-0"
                      />
                      <div className="flex-1 bg-[#f5f1ed] p-3 rounded-2xl text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-[#0a0a0a]">
                            {c.author}
                          </span>
                          <span className="text-[10px] text-[#666666]">
                            {c.timeAgo}
                          </span>
                        </div>
                        <p className="text-[#666666]">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Comment Form Input */}
            <form
              onSubmit={handleAddComment}
              className="p-4 border-t border-black/5 flex items-center gap-2 bg-white"
            >
              <input
                type="text"
                placeholder={
                  user ? "Add a comment..." : "Log in to post a comment..."
                }
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-full bg-[#f5f1ed] text-xs outline-none focus:ring-1 focus:ring-[#0d3b66]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="p-2.5 rounded-full bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
