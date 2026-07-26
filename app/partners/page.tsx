import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { Handshake, Building2, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Hospitality Partners | Wanderluxe",
  description: "Partner with Wanderluxe to showcase your luxury resort or experience to global high-net-worth travelers.",
};

export default function PartnersPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Partner Network"
        title="Become a Certified"
        highlight="Wanderluxe Partner"
        description="Connect your 5-star property, boutique villa, or luxury experience with discerning travelers around the globe."
        image="https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Luxury resort partnership"
        stats={[
          { value: "500+", label: "Verified Resorts" },
          { value: "45%", label: "Direct Booking Growth" },
          { value: "100%", label: "Curated Selection" },
        ]}
      />

      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0a0a0a] mb-3">Why Partner With Wanderluxe?</h2>
            <p className="text-[#666666] text-sm">We provide high-impact exposure, automated booking triggers, and direct integration with premier travel concierge services.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#f5f1ed] space-y-2">
              <Building2 className="w-8 h-8 text-[#0d3b66]" />
              <h3 className="font-semibold text-lg text-[#0a0a0a]">Global Audience</h3>
              <p className="text-xs text-[#666666]">Access over 50,000 verified luxury travelers annually.</p>
            </div>
            <div className="p-6 rounded-3xl bg-[#f5f1ed] space-y-2">
              <ShieldCheck className="w-8 h-8 text-[#2a9d8f]" />
              <h3 className="font-semibold text-lg text-[#0a0a0a]">Instant API Sync</h3>
              <p className="text-xs text-[#666666]">Seamless integration with Spring Boot & PMS booking systems.</p>
            </div>
            <div className="p-6 rounded-3xl bg-[#f5f1ed] space-y-2">
              <Handshake className="w-8 h-8 text-[#f4a261]" />
              <h3 className="font-semibold text-lg text-[#0a0a0a]">Premium Brand Alignment</h3>
              <p className="text-xs text-[#666666]">Elevate your brand alongside five-star luxury destinations.</p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
