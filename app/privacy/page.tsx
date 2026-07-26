import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Wanderluxe",
  description: "Wanderluxe Privacy Policy and data protection standards.",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        highlight="& Security"
        description="Your privacy is paramount. Learn how Wanderluxe protects your personal information, travel itineraries, and payment security."
        image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Secure hotel lobby"
        stats={[{ value: "100%", label: "GDPR Compliant" }]}
      />

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-8 text-[#0a0a0a]">
          <div>
            <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#0d3b66]" />
              <span>Information Collection & Usage</span>
            </h2>
            <p className="text-sm text-[#666666] leading-relaxed">
              Wanderluxe collects personal information such as your name, email address, phone number, and payment information strictly to facilitate travel reservations, process secure payments, and provide personalized concierge recommendations.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Data Protection & Encryption</h3>
            <p className="text-sm text-[#666666] leading-relaxed">
              All transactions are encrypted using 256-bit SSL protocols. We do not sell or rent user data to third-party marketers.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
