import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wanderluxe | Luxury Travel Platform",
  description:
    "Explore and book luxury travel experiences with an AI-powered platform that offers personalized itineraries, destination discovery, and immersive content.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

