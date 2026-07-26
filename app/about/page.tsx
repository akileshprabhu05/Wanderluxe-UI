import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { Globe, Award, ShieldCheck, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Wanderluxe Luxury Travel",
  description: "Learn about Wanderluxe, our mission, values, and vision for luxury tourism.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Our Story & Vision"
        title="Redefining Modern"
        highlight="Luxury Travel"
        description="Wanderluxe connects world travelers with handpicked 5-star sanctuaries and bespoke cultural experiences across six continents."
        image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Luxury villa sunset view"
        stats={[
          { value: "100+", label: "Countries Covered" },
          { value: "50k+", label: "Happy Travelers" },
          { value: "500+", label: "Verified Stays" },
          { value: "99%", label: "Satisfaction Rate" },
        ]}
      />

      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#0d3b66] text-xs font-bold uppercase tracking-wider mb-2 block">
              Core Principles
            </span>
            <h2 className="text-4xl font-bold text-[#0a0a0a] mb-4">
              Crafted for Extraordinary Journeys
            </h2>
            <p className="text-[#666666] leading-relaxed">
              Founded in 2024, Wanderluxe was built on a simple philosophy: true luxury lies in authentic discovery, seamless comfort, and lasting memories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-6 rounded-3xl bg-[#f5f1ed] text-center">
              <Globe className="w-8 h-8 text-[#0d3b66] mx-auto mb-4" />
              <h3 className="font-semibold text-[#0a0a0a] mb-2">Global Curation</h3>
              <p className="text-xs text-[#666666]">Every property & tour is personally inspected by our hospitality experts.</p>
            </div>
            <div className="p-6 rounded-3xl bg-[#f5f1ed] text-center">
              <Award className="w-8 h-8 text-[#2a9d8f] mx-auto mb-4" />
              <h3 className="font-semibold text-[#0a0a0a] mb-2">Five-Star Standard</h3>
              <p className="text-xs text-[#666666]">We partner exclusively with top-rated luxury resorts and award-winning guides.</p>
            </div>
            <div className="p-6 rounded-3xl bg-[#f5f1ed] text-center">
              <ShieldCheck className="w-8 h-8 text-[#f4a261] mx-auto mb-4" />
              <h3 className="font-semibold text-[#0a0a0a] mb-2">24/7 Concierge</h3>
              <p className="text-xs text-[#666666]">Dedicated travel concierges available at every leg of your travel itinerary.</p>
            </div>
            <div className="p-6 rounded-3xl bg-[#f5f1ed] text-center">
              <Heart className="w-8 h-8 text-[#e76f51] mx-auto mb-4" />
              <h3 className="font-semibold text-[#0a0a0a] mb-2">Sustainable Travel</h3>
              <p className="text-xs text-[#666666]">Supporting local eco-initiatives and heritage preservation communities.</p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
