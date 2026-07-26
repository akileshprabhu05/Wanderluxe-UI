import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { Newspaper, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Press & Media | Wanderluxe",
  description: "Press releases, news coverage, and media assets for Wanderluxe.",
};

const pressReleases = [
  { date: "May 2026", title: "Wanderluxe Named Top Luxury Travel Platform of 2026 by Condé Nast Traveler", publication: "Condé Nast Traveler" },
  { date: "March 2026", title: "How AI and High-Touch Concierge Services Are Transforming High-End Tourism", publication: "Forbes Travel Guide" },
  { date: "January 2026", title: "Wanderluxe Expands Overwater Resort Portfolio in Baa Atoll, Maldives", publication: "Architectural Digest" },
];

export default function PressPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Media Room"
        title="Press & News"
        highlight="Highlights"
        description="Discover how Wanderluxe is making headlines in luxury tourism, technology innovation, and sustainable hospitality."
        image="https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Press coverage room"
        stats={[
          { value: "50+", label: "Press Features" },
          { value: "2026", label: "Award Recipient" },
        ]}
      />

      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0a0a0a] mb-8 flex items-center gap-3">
            <Newspaper className="w-7 h-7 text-[#0d3b66]" />
            <span>Featured Press Releases</span>
          </h2>

          <div className="space-y-4">
            {pressReleases.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#f5f1ed] flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#f4a261]">{item.date} • {item.publication}</span>
                  <h3 className="font-semibold text-lg text-[#0a0a0a] mt-1">{item.title}</h3>
                </div>
                <ExternalLink className="w-5 h-5 text-[#0d3b66] shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
