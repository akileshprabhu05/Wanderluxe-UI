"use client";

import { useState } from "react";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    toast.success("Thank you! Our luxury concierge team will respond within 2 hours.");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <SiteShell>
      <PageHero
        eyebrow="24/7 Global Concierge"
        title="Get in Touch"
        highlight="With Us"
        description="Have a question about a resort reservation, custom itinerary design, or corporate partnership? We are here to assist."
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Luxury hotel reception lounge"
        stats={[
          { value: "24/7", label: "Concierge Support" },
          { value: "< 2 hrs", label: "Avg. Response Time" },
          { value: "3", label: "Global Hubs" },
        ]}
      />

      <section className="py-20 px-4 bg-[#f5f1ed]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-lg border border-black/5">
            <div>
              <span className="text-[#0d3b66] text-xs font-bold uppercase tracking-wider mb-2 block">
                Direct Inquiry
              </span>
              <h2 className="text-3xl font-bold text-[#0a0a0a] mb-4">
                We&apos;d Love to Hear From You
              </h2>
              <p className="text-[#666666] text-sm leading-relaxed">
                Connect with our dedicated travel specialists for personalized booking assistance, VIP private jet rentals, or custom safari plans.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#f5f1ed]">
                <Mail className="w-5 h-5 text-[#0d3b66]" />
                <div>
                  <div className="text-xs text-[#666666]">Email Us</div>
                  <div className="font-semibold text-[#0a0a0a]">concierge@wanderluxe.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#f5f1ed]">
                <Phone className="w-5 h-5 text-[#2a9d8f]" />
                <div>
                  <div className="text-xs text-[#666666]">Toll-Free Phone</div>
                  <div className="font-semibold text-[#0a0a0a]">+1 (800) 926-3375</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#f5f1ed]">
                <MapPin className="w-5 h-5 text-[#f4a261]" />
                <div>
                  <div className="text-xs text-[#666666]">Headquarters</div>
                  <div className="font-semibold text-[#0a0a0a]">100 Montgomery St, San Francisco, CA</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-lg border border-black/5">
            <h3 className="text-2xl font-bold text-[#0a0a0a] mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-[#0d3b66]" />
              <span>Send Us a Message</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#666666] mb-1 block">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Eleanor Vance"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#666666] mb-1 block">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="eleanor@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#666666] mb-1 block">Subject</label>
                <input
                  type="text"
                  placeholder="Honeymoon booking inquiry..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#666666] mb-1 block">Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your upcoming travel plans..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
