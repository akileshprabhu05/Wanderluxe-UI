"use client";

import { useState } from "react";
import NavigationBar from "@/components/sections/NavigationBar";
import PremiumFooter from "@/components/sections/PremiumFooter";
import AIAssistant from "@/components/sections/AIAssistant";
import GlobalSearchModal from "@/components/modals/GlobalSearchModal";
import AuthModal from "@/components/modals/AuthModal";
import { useAuthStore } from "@/store/useAuthStore";
import { Toaster } from "sonner";

interface SiteShellProps {
  children: React.ReactNode;
}

export default function SiteShell({ children }: SiteShellProps) {
  const [showAIChat, setShowAIChat] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const openAuthModal = useAuthStore((s) => s.openAuthModal);

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <NavigationBar
        onAIClick={() => setShowAIChat((v) => !v)}
        onSearchClick={() => setShowSearchModal(true)}
        onUserClick={() => openAuthModal("login")}
      />
      <main className="w-full">{children}</main>
      <PremiumFooter />

      {/* Global Overlays */}
      {showAIChat && <AIAssistant onClose={() => setShowAIChat(false)} />}
      <GlobalSearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
      />
      <AuthModal />
    </div>
  );
}
