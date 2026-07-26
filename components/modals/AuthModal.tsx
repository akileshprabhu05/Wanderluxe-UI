"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Lock, User as UserIcon, Sparkles, LogOut, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

export default function AuthModal() {
  const { user, isAuthModalOpen, authModalTab, closeAuthModal, login, logout, openAuthModal } =
    useAuthStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password.");
      return;
    }

    // Generate mock JWT Auth Token
    const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.wanderluxe_token_" + Date.now();
    const mockUser = {
      id: "usr-" + Date.now(),
      name: email.split("@")[0] || "Luxury Traveler",
      email: email,
      avatar: "https://i.pravatar.cc/150?img=68",
      role: "USER" as const,
    };

    login(mockUser, mockToken);
    toast.success(`Welcome back, ${mockUser.name}!`);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in all registration fields.");
      return;
    }

    const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.wanderluxe_token_" + Date.now();
    const mockUser = {
      id: "usr-" + Date.now(),
      name: name,
      email: email,
      avatar: "https://i.pravatar.cc/150?img=33",
      role: "USER" as const,
    };

    login(mockUser, mockToken);
    toast.success(`Account created successfully! Welcome to Wanderluxe.`);
  };

  const handleLogout = () => {
    logout();
    toast.info("Logged out successfully.");
    closeAuthModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8"
        >
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-[#666666] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {user ? (
            /* Logged In User Profile View */
            <div className="text-center py-4 space-y-4">
              <div className="relative w-20 h-20 mx-auto">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover border-4 border-[#0d3b66]/20"
                />
                <div className="absolute bottom-0 right-0 p-1 rounded-full bg-emerald-500 text-white">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0a0a0a]">{user.name}</h3>
                <p className="text-xs text-[#666666]">{user.email}</p>
                <div className="inline-block mt-2 px-3 py-1 rounded-full bg-[#0d3b66]/10 text-[#0d3b66] text-xs font-semibold">
                  VIP Club Member
                </div>
              </div>

              <div className="pt-4 border-t border-black/5">
                <button
                  onClick={handleLogout}
                  className="w-full py-3 rounded-xl border border-rose-200 text-rose-600 font-medium hover:bg-rose-50 flex items-center justify-center gap-2 text-sm transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          ) : (
            /* Auth Login / Register Form */
            <div>
              {/* Tab Selector */}
              <div className="flex bg-[#f5f1ed] rounded-2xl p-1 mb-6">
                <button
                  onClick={() => openAuthModal("login")}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    authModalTab === "login"
                      ? "bg-white text-[#0d3b66] shadow-sm"
                      : "text-[#666666]"
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => openAuthModal("register")}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    authModalTab === "register"
                      ? "bg-white text-[#0d3b66] shadow-sm"
                      : "text-[#666666]"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {authModalTab === "login" ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-[#666666] mb-1 block">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 pl-10 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                      />
                      <Mail className="w-4 h-4 text-[#666666] absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#666666] mb-1 block">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2.5 pl-10 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                      />
                      <Lock className="w-4 h-4 text-[#666666] absolute left-3 top-3" />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Sign In to Wanderluxe</span>
                  </motion.button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-[#666666] mb-1 block">
                      Full Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="Eleanor Vance"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2.5 pl-10 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                      />
                      <UserIcon className="w-4 h-4 text-[#666666] absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#666666] mb-1 block">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 pl-10 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                      />
                      <Mail className="w-4 h-4 text-[#666666] absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#666666] mb-1 block">
                      Create Password
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2.5 pl-10 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                      />
                      <Lock className="w-4 h-4 text-[#666666] absolute left-3 top-3" />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Create Free VIP Account</span>
                  </motion.button>
                </form>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
