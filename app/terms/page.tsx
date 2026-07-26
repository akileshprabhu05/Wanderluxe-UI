import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Wanderluxe",
  description: "Terms and conditions governing the use of Wanderluxe services.",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Terms of Service"
        highlight="& Conditions"
        description="Review the terms governing resort bookings, cancellation policies, user accounts, and platform usage."
        image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Luxury villa deck"
        stats={[{ value: "2026", label: "Terms Version 2.1" }]}
      />

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-8 text-[#0a0a0a]">
          <div>
            <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#0d3b66]" />
              <span>Reservation Agreements & Payments</span>
            </h2>
            <p className="text-sm text-[#666666] leading-relaxed">
              By confirming a reservation through Wanderluxe, you agree to abide by the specific resort and tour cancellation policies displayed at checkout. All bookings are subject to availability and verification.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
