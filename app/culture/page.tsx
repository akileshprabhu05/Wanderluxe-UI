import type { Metadata } from "next";
import CulturePage from "@/components/pages/CulturePage";

export const metadata: Metadata = {
  title: "Culture | Wanderluxe",
  description:
    "Immerse yourself in authentic local culture through curated experiences, traditions, and heritage tours.",
};

export default function Page() {
  return <CulturePage />;
}
