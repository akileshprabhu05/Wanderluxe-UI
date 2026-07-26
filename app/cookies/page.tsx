import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { Cookie } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy | Wanderluxe",
  description: "Wanderluxe Cookie Policy and preference management.",
};

export default function CookiesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Cookie Policy"
        highlight="Preferences"
        description="Learn how we use cookies and tracking technologies to enhance your browsing experience."
        image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Luxury hotel interior"
        stats={[{ value: "Strictly Necessary", label: "Core Cookies" }]}
      />

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-8 text-[#0a0a0a]">
          <div>
            <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
              <Cookie className="w-6 h-6 text-[#0d3b66]" />
              <span>How We Use Cookies</span>
            </h2>
            <p className="text-sm text-[#666666] leading-relaxed">
              We use essential cookies for user authentication, session security, and preference persistence. Performance cookies help us optimize page load speeds and search suggestions.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
