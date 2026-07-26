"use client";

import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles, MapPin, Calendar, DollarSign } from "lucide-react";
import { useState } from "react";

interface AIAssistantProps {
  onClose: () => void;
}

const suggestions = [
  { icon: MapPin, text: "Best beaches in Maldives", color: "#0d3b66" },
  { icon: Calendar, text: "Plan 7-day Italy trip", color: "#2a9d8f" },
  { icon: DollarSign, text: "Budget destinations under $1000", color: "#f4a261" },
] as const;

type Message = {
  role: "assistant" | "user";
  content: string;
};

export default function AIAssistant({ onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI travel assistant. I can help you plan trips, find destinations, book experiences, and discover hidden gems. What would you like to explore today?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
      {
        role: "assistant",
        content:
          "I can help you with that! Based on your preferences, I recommend checking out our curated destinations section or the luxury resorts. Would you like me to suggest a personalized itinerary?",
      },
    ]);
    setInput("");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] p-6 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center"
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>
              <div>
                <h3 className="text-xl">AI Travel Assistant</h3>
                <p className="text-sm text-white/80">
                  Powered by intelligent travel planning
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </motion.button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white"
                      : "bg-[#f5f1ed] text-[#0a0a0a]"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </motion.div>
            ))}

            {messages.length === 1 && (
              <div className="space-y-3 mt-6">
                <p className="text-sm text-[#666666] text-center">Try asking:</p>
                <div className="grid grid-cols-1 gap-3">
                  {suggestions.map((suggestion, index) => {
                    const Icon = suggestion.icon;
                    return (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.02, x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setInput(suggestion.text)}
                        className="flex items-center gap-3 p-4 rounded-xl bg-white border border-black/10 hover:border-black/20 transition-colors text-left"
                      >
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${suggestion.color}20` }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: suggestion.color }}
                          />
                        </div>
                        <span className="text-sm text-[#0a0a0a]">
                          {suggestion.text}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-black/5">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask me anything about travel..."
                className="flex-1 px-4 py-3 rounded-xl bg-[#f5f1ed] outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSend}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

