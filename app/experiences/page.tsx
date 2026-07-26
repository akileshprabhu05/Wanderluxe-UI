import type { Metadata } from "next";
import ExperiencesPage from "@/components/pages/ExperiencesPage";

export const metadata: Metadata = {
  title: "Experiences | Wanderluxe",
  description:
    "Book unforgettable luxury travel experiences — diving, trekking, safaris, culinary tours, and wellness retreats.",
};

export default function Page() {
  return <ExperiencesPage />;
}
