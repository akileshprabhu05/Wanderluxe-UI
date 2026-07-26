import type { Metadata } from "next";
import { Suspense } from "react";
import DestinationsPage from "@/components/pages/DestinationsPage";

export const metadata: Metadata = {
  title: "Destinations | Wanderluxe",
  description:
    "Explore curated luxury destinations across the globe — beaches, mountains, cultural capitals, and hidden gems.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f1ed] flex items-center justify-center text-[#0d3b66]">Loading Destinations...</div>}>
      <DestinationsPage />
    </Suspense>
  );
}
