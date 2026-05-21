"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { GridLines } from "./GridLines";

interface ContactProps {
  onPageChange: (page: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onPageChange }) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-black text-white border-t border-neutral-900 pt-24 pb-12 px-6 md:px-16 font-sans overflow-hidden">
      {/* Background Grid Lines */}
      <GridLines theme="dark" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-20">
        {/* 1. BIG CALL TO ACTION BLOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-500 mb-4 block">
              READY TO COLLABORATE?
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-none">
              START YOUR <br />
              <span className="text-stroke text-white font-normal italic">DREAM</span> SPACE
            </h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed mt-6 max-w-md">
              Let&apos;s build environments that inspire. Send us a message or schedule a direct consultation with our principal design leads.
            </p>
          </div>

          {/* Clean Contact Form */}
          <div className="bg-neutral-950 border border-neutral-900 p-8 rounded-3xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-neutral-900 border border-neutral-850 focus:border-white outline-none rounded-xl py-3 px-4 text-sm transition-colors text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-neutral-900 border border-neutral-850 focus:border-white outline-none rounded-xl py-3 px-4 text-sm transition-colors text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">
                      Project Details (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your space..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-neutral-900 border border-neutral-850 focus:border-white outline-none rounded-xl py-3 px-4 text-sm transition-colors text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-white text-black hover:bg-neutral-200 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Request Consultation</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-white mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold tracking-tight mb-2 uppercase">
                    CONSULTATION SENT!
                  </h3>
                  <p className="text-sm text-neutral-400 max-w-xs">
                    Thank you, {formData.name}. Our principal architect will contact you within 24 business hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 2. THREE COLUMN FOOTER LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-neutral-900 pt-16">
          {/* Column 1: Logo & Statement */}
          <div className="flex flex-col gap-4">
            <button
              onClick={() => onPageChange("home")}
              className="h-7 hover:opacity-80 transition-opacity cursor-pointer flex items-center shrink-0"
            >
              <Image
                src="/IVAS-LOGO.png"
                alt="IVAS Logo"
                width={80}
                height={34}
                className="h-full w-auto object-contain"
              />
            </button>
            <p className="text-neutral-500 text-xs leading-relaxed max-w-sm">
              We design environments that combine modern engineering, aesthetic clarity, and environmental harmony to improve modern living.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
              NAVIGATION
            </span>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { label: "Home", id: "home" },
                { label: "About", id: "about" },
                { label: "Works", id: "projects" },
                { label: "Pricing", id: "pricing" },
                { label: "Blogs", id: "blogs" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onPageChange(link.id)}
                  className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer py-1"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact & Meta Info */}
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
                OFFICE LOCATION
              </span>
              <div className="flex flex-col gap-2 text-sm text-neutral-400">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-neutral-600 shrink-0" />
                  <span>23 Park Avenue, Suite 104, New York</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-neutral-600 shrink-0" />
                  <a href="mailto:hello@ivas.design" className="hover:text-white transition-colors">
                    hello@ivas.design
                  </a>
                </p>
              </div>
            </div>

            {/* Thumbnail Mockup */}
            <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-neutral-900 hidden lg:block">
              <Image
                src="/vorta_studios_1779281524283.png"
                alt="Mini Architecture Mockup"
                fill
                className="object-cover brightness-75"
              />
            </div>
          </div>
        </div>

        {/* 3. COPYRIGHT & SCROLL TO TOP */}
        <div className="flex justify-between items-center border-t border-neutral-900 pt-8 text-[10px] text-neutral-600 tracking-wider">
          <span>
            © 2026 IVAS. ALL RIGHTS RESERVED.
          </span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 uppercase font-bold text-neutral-450 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
