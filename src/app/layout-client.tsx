"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Menu } from "@/components/Menu";
import { Footer } from "@/components/Footer";
import Lenis from "lenis";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const lenisRef = useRef<Lenis | null>(null);

  // Map route pathname to page ID
  const getActivePage = (path: string) => {
    if (path === "/") return "home";
    if (path.startsWith("/about")) return "about";
    if (path.startsWith("/services")) return "services";
    if (path.startsWith("/projects")) return "projects";
    if (path.startsWith("/pricing")) return "pricing";
    if (path.startsWith("/blogs")) return "blogs";
    if (path.startsWith("/contact")) return "contact";
    return "home";
  };

  const activePage = getActivePage(pathname);

  // Handle routing navigation
  const handlePageChange = (pageId: string) => {
    if (pageId === "home") {
      router.push("/");
    } else if (pageId === "contact") {
      router.push("/contact");
    } else {
      router.push(`/${pageId}`);
    }
  };

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      cancelAnimationFrame(rafId);
    };
  }, [isLoading]);

  // Stop scroll when menu is active
  useEffect(() => {
    if (lenisRef.current) {
      if (isMenuOpen) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
  }, [isMenuOpen]);

  // Scroll to top instantly on route change
  useEffect(() => {
    if (!isLoading) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }
  }, [pathname, isLoading]);

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#f2f2f2] text-[#5e4028] selection:bg-[#5e4028] selection:text-[#f7f4ef] ${
        isLoading ? "h-screen overflow-hidden select-none pointer-events-none" : ""
      }`}
    >
      {/* 1. Preloader Screen */}
      <AnimatePresence>
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* 2. Floating Navbar */}
      <Navbar
        activePage={activePage}
        onPageChange={handlePageChange}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      {/* 3. Fullscreen Navigation Grid Menu */}
      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* 4. Main Page Views Grid */}
      <main className="flex-1 flex flex-col w-full relative z-10 pt-0 overflow-x-clip">
        {children}
      </main>

      {/* 5. Shared Footer */}
      <Footer />
    </div>
  );
}
