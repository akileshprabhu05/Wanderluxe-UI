"use client";

import { motion } from "motion/react";
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  footerDiscoverLinks,
  footerCompanyLinks,
  footerLegalLinks,
} from "@/constants/navigation";
import { toast } from "sonner";

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com" },
  { icon: Instagram, href: "https://instagram.com" },
  { icon: Twitter, href: "https://twitter.com" },
  { icon: Linkedin, href: "https://linkedin.com" },
] as const;

export default function PremiumFooter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thank you for subscribing to Wanderluxe Travel Newsletter!");
    setEmail("");
  };

  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 w-fit">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0d3b66] to-[#2a9d8f] flex items-center justify-center"
              >
                <Globe className="w-6 h-6 text-white" />
              </motion.div>
              <span className="font-semibold text-2xl">Wanderluxe</span>
            </Link>

            <p className="text-white/70 mb-6 max-w-md text-sm leading-relaxed">
              Crafting extraordinary luxury travel experiences with bespoke itineraries
              and five-star resort accommodations across the world&apos;s most captivating destinations.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60">
                <Mail className="w-4 h-4 text-[#2a9d8f]" />
                <span className="text-sm">concierge@wanderluxe.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Phone className="w-4 h-4 text-[#2a9d8f]" />
                <span className="text-sm">+1 (800) 926-3375</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-[#2a9d8f]" />
                <span className="text-sm">San Francisco, CA & Dubai, UAE</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#f4a261]">Discover</h4>
            <ul className="space-y-3">
              {footerDiscoverLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-[#f4a261] transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#f4a261]">Company</h4>
            <ul className="space-y-3">
              {footerCompanyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-[#f4a261] transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#f4a261]">Legal</h4>
            <ul className="space-y-3">
              {footerLegalLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-[#f4a261] transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-3">Subscribe to Our Travel Newsletter</h3>
            <p className="text-white/60 text-sm mb-6">
              Get exclusive member deals, private villa drops, and curated destination guides.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 outline-none focus:border-[#f4a261] transition-colors text-white placeholder-white/40 text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white font-medium flex items-center justify-center gap-2 text-sm shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>Subscribe</span>
              </motion.button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/40 text-sm">
              © 2026 Wanderluxe Luxury Travel Platform. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-[#0d3b66] hover:to-[#2a9d8f] flex items-center justify-center transition-colors text-white"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
