"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Menu } from "@/components/Menu";
import { Contact } from "@/components/Contact";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Map route pathname to page ID
  const getActivePage = (path: string) => {
    if (path === "/") return "home";
    if (path.startsWith("/about")) return "about";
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

  // Scroll to top instantly on route change
  useEffect(() => {
    if (!isLoading) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, isLoading]);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-white selection:text-black">
      {/* 1. Preloader Screen */}
      <AnimatePresence mode="wait">
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <>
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
            onPageChange={handlePageChange}
            activePage={activePage}
          />

          {/* 4. Main Page Views Grid */}
          <main className="flex-1 flex flex-col w-full relative z-10 pt-0">
            {children}
          </main>

          {/* 5. Shared Contact Footer */}
          <Contact onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
