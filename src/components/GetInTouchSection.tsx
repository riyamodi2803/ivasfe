"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Globe, MapPin, Building, Send } from "lucide-react";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { SplitTextReveal } from "./SplitTextReveal";

export const GetInTouchSection: React.FC = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormState({ name: "", email: "", message: "" });
      }, 3000);
    }
  };

  const contactDetails = [
    {
      icon: <Building className="w-5 h-5" />,
      label: "Company Name",
      value: "IVAS INTERIORS",
      href: null,
      isLowercase: false,
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone Number",
      value: "+91 XXXXX XXXXX",
      href: "tel:+910000000000",
      isLowercase: false,
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email Address",
      value: "info@ivasinteriors.com",
      href: "mailto:info@ivasinteriors.com",
      isLowercase: true,
    },
    {
      icon: <Globe className="w-5 h-5" />,
      label: "Official Website",
      value: "www.ivasinteriors.com",
      href: "https://www.ivasinteriors.com",
      isLowercase: true,
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Studio Location",
      value: "AHMEDABAD, GUJARAT",
      href: "https://maps.google.com/?q=Ahmedabad,+Gujarat",
      isLowercase: false,
    },
  ];

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028] overflow-hidden">
      <GridLines theme="light" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-455 block mb-2">
            GET IN TOUCH
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-none">
            <SplitTextReveal text="LET'S CONNECT" mode="letter-stagger" />
          </h2>
          <p className="text-neutral-500 text-sm mt-4 leading-relaxed">
            We would love to hear about your project and help you create inspiring spaces. Reach out directly or send us a quick inquiry.
          </p>
        </div>

        {/* Dual Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Details Cards (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="text-lg font-extrabold uppercase tracking-wider mb-2 border-b border-[#5e4028]/10 pb-2">
              Contact Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactDetails.map((item, idx) => {
                const isLink = !!item.href;
                const ContentWrapper = isLink ? "a" : "div";

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <ContentWrapper
                      {...(isLink
                        ? {
                            href: item.href || undefined,
                            target: "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                      className={`flex items-center gap-4 p-5 rounded-2xl border bg-white/50 border-[#5e4028]/10 transition-all duration-300 ${
                        isLink
                          ? "hover:border-[#5e4028]/30 hover:bg-white hover:shadow-md hover:translate-x-1 cursor-pointer"
                          : ""
                      }`}
                    >
                      <div className="p-3 rounded-xl bg-[#5e4028]/5 text-[#5e4028] shrink-0">
                        {item.icon}
                      </div>
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-[10px] uppercase font-bold text-neutral-450 tracking-wider">
                          {item.label}
                        </span>
                        <span className={`text-xs sm:text-sm font-black mt-0.5 tracking-tight break-all sm:break-normal text-[#5e4028] ${
                          item.isLowercase ? "normal-case font-extrabold" : "uppercase"
                        }`}>
                          {item.value}
                        </span>
                      </div>
                    </ContentWrapper>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form (col-span-6) */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#5e4028]/10 p-8 rounded-3xl shadow-xl relative overflow-hidden">
              {/* Corner Accents */}
              <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#5e4028]/20 rounded-full" />
              <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-[#5e4028]/20 rounded-full" />

              <h3 className="text-lg font-extrabold uppercase tracking-wider mb-6 text-[#5e4028]">
                Send a Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center flex flex-col items-center justify-center gap-3"
                >
                  <div className="w-12 h-12 rounded-full bg-[#5e4028] text-white flex items-center justify-center">
                    <Send className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-extrabold uppercase text-[#5e4028]">
                    Message Sent!
                  </h4>
                  <p className="text-xs text-neutral-500 max-w-xs">
                    Thank you for reaching out. We will get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-neutral-455 tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="bg-transparent border-b border-[#5e4028]/25 focus:border-[#5e4028] outline-none py-2 text-sm text-[#5e4028] font-bold placeholder-[#5e4028]/35 transition-colors duration-300 w-full"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-neutral-455 tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="bg-transparent border-b border-[#5e4028]/25 focus:border-[#5e4028] outline-none py-2 text-sm text-[#5e4028] font-bold placeholder-[#5e4028]/35 transition-colors duration-300 w-full"
                    />
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-neutral-455 tracking-wider">
                      Tell us about your project
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe your design vision..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="bg-transparent border-b border-[#5e4028]/25 focus:border-[#5e4028] outline-none py-2 text-sm text-[#5e4028] font-bold placeholder-[#5e4028]/35 transition-colors duration-300 w-full resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="mt-4">
                    <HoverButton text="Submit Inquiry" className="w-full" />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
