import type { Metadata } from "next";
import ResortsPage from "@/components/pages/ResortsPage";

export const metadata: Metadata = {
  title: "Resorts | Wanderluxe",
  description:
    "Discover premium resorts and luxury villas with world-class amenities, breathtaking views, and impeccable service.",
};

export default function Page() {
  return <ResortsPage />;
}
