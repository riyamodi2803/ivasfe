"use client";

import React, { useState, useEffect, useRef } from "react";
import { Hero } from "./Hero/Hero";
import { GridLines } from "./GridLines";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Calendar } from "lucide-react";

// Pro-level Custom Dropdown Component
interface CustomSelectProps {
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  onChange: (val: string) => void;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  value,
  options,
  placeholder,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Prevent wheel events from propagating to the page
  useEffect(() => {
    const el = dropdownRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const atTop = scrollTop === 0 && e.deltaY < 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight && e.deltaY > 0;
      if (!atTop && !atBottom) {
        e.stopPropagation();
      }
      e.preventDefault();
      el.scrollTop += e.deltaY;
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isOpen]);

  return (
    <div ref={containerRef} className="flex flex-col gap-1.5 relative w-full">
      <label className="text-[10px] uppercase tracking-widest font-bold text-[#5e4028]/85">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-[#f7f4ef]/45 border border-[#5e4028]/15 focus:border-[#5e4028] outline-none rounded-xl py-3 px-4 text-sm transition-all duration-300 text-[#5e4028] min-h-[46px] text-left cursor-pointer hover:border-[#5e4028]/45"
      >
        <span className={value ? "text-[#5e4028] font-medium" : "text-[#5e4028]/40"}>
          {value || placeholder}
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-[#5e4028] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#5e4028] shrink-0" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 right-0 top-[calc(100%+5px)] z-30 bg-[#f7f4ef] border border-[#5e4028]/15 rounded-xl shadow-lg max-h-[220px] overflow-y-auto py-1"
          >
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
                className={`w-full text-left py-2.5 px-4 text-sm transition-colors hover:bg-[#5e4028] hover:text-[#f7f4ef] ${
                  value === opt ? "bg-[#5e4028]/10 font-bold" : "text-[#5e4028]/85"
                }`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Pro-level Custom DatePicker Component
interface CustomDatePickerProps {
  label: string;
  value: string;
  minDate: string;
  placeholder: string;
  onChange: (val: string) => void;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  label,
  value,
  minDate,
  placeholder,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(() => {
    if (value) return new Date(value);
    if (minDate) return new Date(minDate);
    return new Date();
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const [prevValue, setPrevValue] = useState(value);
  if (value !== prevValue) {
    setPrevValue(value);
    if (value) {
      setCurrentDate(new Date(value));
    }
  }

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const formatDateForDisplay = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDayOfWeek = new Date(year, month, 1).getDay();

  const emptyCells = Array.from({ length: startDayOfWeek });
  const dayCells = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div ref={containerRef} className="flex flex-col gap-1.5 relative w-full">
      <label className="text-[10px] uppercase tracking-widest font-bold text-[#5e4028]/85">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-[#f7f4ef]/45 border border-[#5e4028]/15 focus:border-[#5e4028] outline-none rounded-xl py-3 px-4 text-sm transition-all duration-300 text-[#5e4028] min-h-[46px] text-left cursor-pointer hover:border-[#5e4028]/45"
      >
        <span className={value ? "text-[#5e4028] font-medium" : "text-[#5e4028]/40"}>
          {formatDateForDisplay(value) || placeholder}
        </span>
        <Calendar className="w-4 h-4 text-[#5e4028]/60 shrink-0" />
      </button>

      {/* Hidden input for HTML form native required validation */}
      <input
        type="text"
        required
        value={value}
        readOnly
        className="sr-only pointer-events-none w-0 h-0 opacity-0"
        tabIndex={-1}
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 right-0 sm:left-auto sm:right-0 md:left-0 md:right-auto top-[calc(100%+5px)] z-30 w-full min-w-[280px] max-w-[320px] bg-[#f7f4ef] border border-[#5e4028]/15 rounded-2xl shadow-xl p-4 flex flex-col gap-3"
          >
            {/* Header: Month Navigation */}
            <div className="flex items-center justify-between border-b border-[#5e4028]/10 pb-2">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] text-[#5e4028] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-extrabold uppercase tracking-wide text-[#5e4028]">
                {months[month]} {year}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] text-[#5e4028] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekdays Row */}
            <div className="grid grid-cols-7 text-[10px] text-[#5e4028]/50 font-black tracking-wider text-center uppercase">
              {weekDays.map((day) => (
                <div key={day} className="py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {/* Empty cells for leading offset days */}
              {emptyCells.map((_, i) => (
                <div key={`empty-${i}`} />
              ))}

              {/* Day cells */}
              {dayCells.map((day) => {
                const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const isDisabled = !!minDate && dateStr < minDate;
                const isSelected = value === dateStr;

                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      onChange(dateStr);
                      setIsOpen(false);
                    }}
                    className={`w-8 h-8 mx-auto text-xs font-semibold flex items-center justify-center transition-all ${
                      isSelected
                        ? "bg-[#5e4028] text-[#f7f4ef] font-bold rounded-full shadow-sm"
                        : isDisabled
                        ? "text-[#5e4028]/20 cursor-not-allowed"
                        : "text-[#5e4028] hover:bg-[#5e4028]/10 rounded-full cursor-pointer"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNo: "",
    propertySize: "",
    service: "",
    estimatedBudget: "",
    startDate: "",
    notes: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Get current date string (YYYY-MM-DD) to prevent past dates
  const [minDateString, setMinDateString] = useState("");
  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const timer = setTimeout(() => {
      setMinDateString(`${yyyy}-${mm}-${dd}`);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        fullName: "",
        email: "",
        mobileNo: "",
        propertySize: "",
        service: "",
        estimatedBudget: "",
        startDate: "",
        notes: "",
      });
    }, 5000);
  };

  const propertySizeOptions = ["1BHK", "2BHK", "3BHK", "4BHK", "5BHK", "Office"];
  const serviceOptions = [
    "Residential Interior Design",
    "Commercial Interior Design",
    "Modular Kitchen Design",
    "Bedroom Design",
    "Living Room Design",
    "Office Interior Solutions",
    "Furniture Design",
    "3D Visualization",
    "Turnkey Interiors",
    "Renovation & Remodelling",
  ];

  return (
    <div className="w-full bg-[#f7f4ef] font-sans overflow-x-clip">
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <Hero
        backgroundImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390901/contact_hero_ilwbg2.webp"
        imageAlt="Architectural planning mockup landscape"
        subtitle="CONNECT WITH US"
        titleNode={
          <>
            LET&apos;S SHAPE <br />
            <span className="text-stroke text-white font-normal italic">YOUR SPACE</span>
          </>
        }
        description="Whether you want to start a new architectural design, remodel your workspace, or request an interior layout consultation, our principal leads are ready to collaborate."
        rightNode={
          <div className="hidden md:flex flex-col items-end border-r border-white/20 pr-10 pb-4 h-[200px] justify-between relative">
            <span className="text-white text-[10px] uppercase tracking-widest font-mono">[CONTACT]</span>
            <span className="text-white text-[10px] uppercase tracking-widest font-mono absolute bottom-0 right-8 translate-y-full -rotate-90 origin-bottom-right whitespace-nowrap">SCROLL DOWN</span>
          </div>
        }
      />

      {/* 2. INQUIRY CARDS & FORM CONTAINER */}
      <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-16 flex flex-col gap-16">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
            <div className="bg-white border border-[#5e4028]/10 p-6 sm:p-8 rounded-3xl text-center flex flex-col items-center gap-2 hover:border-[#5e4028]/35 transition-all duration-300 shadow-sm">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#5e4028]/50">
                PROJECT INQUIRIES
              </span>
              <a
                href="mailto:ivasinteriors@gmail.com"
                className="text-xl font-bold hover:opacity-80 transition-opacity mt-2 text-[#5e4028]"
              >
                ivasinteriors@gmail.com
              </a>
              <span className="text-xs text-[#5e4028]/70 mt-1">Average response: 12 hours</span>
            </div>
 
            <div className="bg-[#5e4028] border border-[#5e4028] p-6 sm:p-8 rounded-3xl text-center flex flex-col items-center gap-2 hover:bg-[#5e4028]/95 transition-all duration-300 shadow-md text-[#f7f4ef]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#f7f4ef]/60">
                OFFICE LINE
              </span>
              <a
                href="tel:+1234567890"
                className="text-xl font-bold hover:opacity-80 transition-opacity mt-2 text-[#f7f4ef]"
              >
                +1 (234) 567-890
              </a>
              <span className="text-xs text-[#f7f4ef]/70 mt-1">Mon - Fri: 9:00 AM - 6:00 PM EST</span>
            </div>
          </div>
 
          {/* Inquiry Form */}
          <div className="bg-white border border-[#5e4028]/10 p-5 sm:p-8 md:p-12 rounded-3xl shadow-sm w-full">
            <div className="mb-10 lg:text-center text-start">
              <span className="text-[10px] uppercase tracking-widest font-black text-neutral-400">[ INQUIRY FORM ]</span>
              <h2 className="text-3xl font-black uppercase text-[#5e4028] tracking-tight mt-2">REQUEST A CONSULTATION</h2>
              <p className="text-sm text-[#5e4028]/70 mt-2">Fill in your requirements below and our lead design associate will reach out to you.</p>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-[#5e4028]/85">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="bg-[#f7f4ef]/45 border border-[#5e4028]/15 focus:border-[#5e4028] outline-none rounded-xl py-3 px-4 text-sm transition-colors text-[#5e4028] placeholder-[#5e4028]/40"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-[#5e4028]/85">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#f7f4ef]/45 border border-[#5e4028]/15 focus:border-[#5e4028] outline-none rounded-xl py-3 px-4 text-sm transition-colors text-[#5e4028] placeholder-[#5e4028]/40"
                    />
                  </div>

                  {/* Mobile No (Permanent Indian Flag +91 Prefix) */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-[#5e4028]/85">
                      Mobile No. *
                    </label>
                    <div className="flex items-center bg-[#f7f4ef]/45 border border-[#5e4028]/15 focus-within:border-[#5e4028] transition-colors rounded-xl overflow-hidden min-h-[46px] px-3">
                      {/* Flag and code */}
                      <div className="flex items-center gap-2 pr-2 border-r border-[#5e4028]/15 select-none shrink-0">
                        {/* Inline Vector SVG Flag of India */}
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" className="w-5 h-3.5 object-cover rounded-[2px] shadow-sm">
                          <rect width="900" height="200" fill="#FF9933" />
                          <rect y="200" width="900" height="200" fill="#FFFFFF" />
                          <rect y="400" width="900" height="200" fill="#138808" />
                          <g transform="translate(450,300)">
                            <circle r="90" fill="none" stroke="#000080" strokeWidth="10" />
                            <circle r="20" fill="#000080" />
                            {/* Spokes */}
                            <path d="M 0 0 L 0 -90 M 0 0 L 0 90 M 0 0 L -90 0 M 0 0 L 90 0" stroke="#000080" strokeWidth="4" />
                            <path d="M 0 0 L -64 -64 M 0 0 L 64 64 M 0 0 L -64 64 M 0 0 L 64 -64" stroke="#000080" strokeWidth="4" />
                            <path d="M 0 0 L -35 -83 M 0 0 L 35 83 M 0 0 L -35 83 M 0 0 L 35 -83" stroke="#000080" strokeWidth="4" />
                            <path d="M 0 0 L -83 -35 M 0 0 L 83 35 M 0 0 L -83 35 M 0 0 L 83 -35" stroke="#000080" strokeWidth="4" />
                          </g>
                        </svg>
                        <span className="text-sm font-bold text-[#5e4028]">+91</span>
                      </div>
                      {/* Input */}
                      <input
                        type="tel"
                        required
                        placeholder="98765 43210"
                        pattern="[0-9]{10}"
                        title="Please enter a valid 10-digit mobile number"
                        value={formData.mobileNo}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                          setFormData({ ...formData, mobileNo: val });
                        }}
                        className="w-full bg-transparent outline-none py-3 pl-3 text-sm text-[#5e4028] placeholder-[#5e4028]/40"
                      />
                    </div>
                  </div>

                  {/* Expected Start Date (Custom Date Picker) */}
                  <CustomDatePicker
                    label="Expected Start Date *"
                    value={formData.startDate}
                    minDate={minDateString}
                    placeholder="Select start date"
                    onChange={(val) => setFormData({ ...formData, startDate: val })}
                  />

                  {/* Property Size Dropdown (Custom Selection) */}
                  <CustomSelect
                    label="Property Size (Optional)"
                    value={formData.propertySize}
                    options={propertySizeOptions}
                    placeholder="Select property size"
                    onChange={(val) => setFormData({ ...formData, propertySize: val })}
                  />

                  {/* Service Dropdown (Custom Selection) */}
                  <CustomSelect
                    label="Service (Optional)"
                    value={formData.service}
                    options={serviceOptions}
                    placeholder="Select service type"
                    onChange={(val) => setFormData({ ...formData, service: val })}
                  />

                  {/* Estimated Budget */}
                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-[#5e4028]/85">
                      Estimated Budget *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ₹25,000 - ₹50,000"
                      value={formData.estimatedBudget}
                      onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                      className="bg-[#f7f4ef]/45 border border-[#5e4028]/15 focus:border-[#5e4028] outline-none rounded-xl py-3 px-4 text-sm transition-colors text-[#5e4028] placeholder-[#5e4028]/40"
                    />
                  </div>

                  {/* Notes / Requirement Details */}
                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-[#5e4028]/85">
                      Notes
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Message / Requirement Details"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="bg-[#f7f4ef]/45 border border-[#5e4028]/15 focus:border-[#5e4028] outline-none rounded-xl py-3 px-4 text-sm transition-colors text-[#5e4028] placeholder-[#5e4028]/40 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="md:col-span-2 mt-4">
                    <button
                      type="submit"
                      className="group relative w-full h-[52px] rounded-full overflow-hidden border border-[#5e4028] bg-transparent text-[#5e4028] flex items-center justify-center font-bold tracking-widest text-xs uppercase transition-all duration-500 cursor-pointer shadow-sm"
                    >
                      {/* Hover Slide Background Fill */}
                      <span className="absolute inset-0 w-full h-full bg-[#5e4028] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76,0,0.24,1]"></span>
                      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-[#f7f4ef] transition-colors duration-500">
                        <span>SUBMIT INQUIRY</span>
                        <Send className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-container"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-[#5e4028] mb-4 animate-bounce" />
                  <h3 className="text-2xl font-black tracking-tight mb-2 uppercase text-[#5e4028]">
                    INQUIRY SUBMITTED!
                  </h3>
                  <p className="text-sm text-[#5e4028]/85 max-w-sm">
                    Thank you, {formData.fullName}. Our specialized design team has received your details and will contact you within 24 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};
