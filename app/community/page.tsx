import type { Metadata } from "next";
import CommunityPage from "@/components/pages/CommunityPage";

export const metadata: Metadata = {
  title: "Community | Wanderluxe",
  description:
    "Join the Wanderluxe travel community — share stories, discover adventures, and connect with fellow luxury travelers.",
};

export default function Page() {
  return <CommunityPage />;
}
