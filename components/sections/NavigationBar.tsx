"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, Search, User, Globe, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { mainNavLinks } from "@/constants/navigation";
import { useAuthStore } from "@/store/useAuthStore";

interface NavigationBarProps {
  onAIClick: () => void;
  onSearchClick: () => void;
  onUserClick: () => void;
}

export default function NavigationBar({
  onAIClick,
  onSearchClick,
  onUserClick,
}: NavigationBarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user } = useAuthStore();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const showSolidNav = scrolled || !isHome;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showSolidNav
            ? "bg-white/80 backdrop-blur-xl shadow-lg border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0d3b66] to-[#2a9d8f] flex items-center justify-center"
              >
                <Globe className="w-5 h-5 text-white" />
              </motion.div>
              <span
                className={`font-semibold text-xl ${
                  showSolidNav ? "text-[#0a0a0a]" : "text-white"
                }`}
              >
                Wanderluxe
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {mainNavLinks.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  active={pathname === link.href}
                  solid={showSolidNav}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onAIClick}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-sm font-medium shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Assistant</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSearchClick}
                className={`p-2 rounded-full hover:bg-black/5 ${
                  showSolidNav ? "text-[#0a0a0a]" : "text-white"
                }`}
                title="Search Destinations"
              >
                <Search className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onUserClick}
                className={`p-1.5 rounded-full hover:bg-black/5 flex items-center justify-center ${
                  showSolidNav ? "text-[#0a0a0a]" : "text-white"
                }`}
                title="User Profile / Sign In"
              >
                {user ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover border-2 border-[#0d3b66]"
                  />
                ) : (
                  <User className="w-5 h-5" />
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMobileOpen((v) => !v)}
                className={`md:hidden p-2 rounded-full hover:bg-black/5 ${
                  showSolidNav ? "text-[#0a0a0a]" : "text-white"
                }`}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-0 top-20 z-40 md:hidden bg-white/95 backdrop-blur-xl border-b border-black/5 shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">
              {mainNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-xl text-base transition-colors ${
                    pathname === link.href
                      ? "bg-[#0d3b66]/10 text-[#0d3b66] font-medium"
                      : "text-[#0a0a0a] hover:bg-black/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={onAIClick}
                className="mt-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white text-left sm:hidden"
              >
                AI Assistant
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  href,
  active,
  solid,
  children,
}: {
  href: string;
  active: boolean;
  solid: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="relative group">
      <motion.span
        whileHover={{ y: -2 }}
        className={`transition-colors text-sm font-medium ${
          active
            ? "text-[#0d3b66] font-semibold"
            : solid
              ? "text-[#0a0a0a] hover:text-[#0d3b66]"
              : "text-white hover:text-white/80"
        }`}
      >
        {children}
      </motion.span>
      <motion.div
        className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-[#0d3b66] transition-transform origin-left ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  );
}
