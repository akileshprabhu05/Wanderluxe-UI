import { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { Briefcase, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers | Wanderluxe",
  description: "Join the Wanderluxe team shaping the future of global luxury travel.",
};

const jobOpenings = [
  { title: "Senior Travel Concierge Specialist", location: "San Francisco, CA", type: "Full-Time" },
  { title: "Luxury Hospitality Relationship Manager", location: "Dubai, UAE", type: "Full-Time" },
  { title: "Senior Full Stack Engineer (Next.js & Spring)", location: "Remote", type: "Full-Time" },
  { title: "UI/UX Designer - Luxury Products", location: "Remote", type: "Full-Time" },
];

export default function CareersPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Join Our Team"
        title="Shape the Future of"
        highlight="Luxury Travel"
        description="We are seeking passionate hospitality experts, product designers, and engineers dedicated to delivering world-class travel experiences."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
        imageAlt="Modern luxury workplace"
        stats={[
          { value: "4", label: "Open Positions" },
          { value: "100%", label: "Remote-Friendly" },
          { value: "4.9★", label: "Culture Rating" },
        ]}
      />

      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0a0a0a] mb-8 flex items-center gap-3">
            <Briefcase className="w-7 h-7 text-[#0d3b66]" />
            <span>Current Openings</span>
          </h2>

          <div className="space-y-4">
            {jobOpenings.map((job, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#f5f1ed] flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
              >
                <div>
                  <h3 className="font-semibold text-lg text-[#0a0a0a]">{job.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-[#666666] mt-1">
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#0d3b66]">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
