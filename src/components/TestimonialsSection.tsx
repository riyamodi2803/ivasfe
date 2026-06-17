"use client";

import React, { useState } from "react";
import { GridLines } from "./GridLines";
import { SplitTextReveal } from "./SplitTextReveal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const TESTIMONIALS = [
  {
    id: 1,
    tag: "Residential",
    rating: 5,
    quote: "IVAS INTERIORS transformed our home beautifully. Their team understood our vision perfectly and delivered beyond expectations.",
    author: "Rahul & Sneha Sharma",
    role: "Homeowner",
    company: "Ahmedabad",
  },
  {
    id: 2,
    tag: "Office Spaces",
    rating: 5,
    quote: "The entire office interior project was handled professionally with modern and practical designs. Great coordination!",
    author: "Vikram Mehta",
    role: "Founder",
    company: "TechSpace Solutions",
  },
  {
    id: 3,
    tag: "Modern Living",
    rating: 5,
    quote: "From planning to execution, everything was smooth and perfectly managed. Our living room feels so spacious now.",
    author: "Pooja Singhal",
    role: "Resident",
    company: "Hanspura",
  },
  {
    id: 4,
    tag: "Modular Kitchen",
    rating: 5,
    quote: "Their attention to detail, modular kitchen layout, and Vastu planning were remarkable. High quality and transparent execution.",
    author: "Ananya Goel",
    role: "Creative Director",
    company: "DesignHub",
  },
  {
    id: 5,
    tag: "Execution",
    rating: 5,
    quote: "Outstanding customer service and high-quality finishes. The design team made the whole process easy and delivered on time.",
    author: "Amit Patel",
    role: "Managing Director",
    company: "Patel Holdings",
  },
  {
    id: 6,
    tag: "Bedroom Design",
    rating: 5,
    quote: "They created a tranquil sanctuary in our master bedroom. Beautiful material choices and warm lighting design.",
    author: "Kirti Deshmukh",
    role: "Freelance Architect",
    company: "Ahmedabad",
  },
];

const TRIPLE_TESTIMONIALS = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

export const TestimonialsSection: React.FC = () => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    if (swiper) swiper.slidePrev();
  };

  const nextSlide = () => {
    if (swiper) swiper.slideNext();
  };

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028] overflow-hidden">
      <GridLines theme="light" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 flex flex-col items-center">
        
        {/* Centered Section Header */}
        <div className="lg:text-center text-start max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400">
            [ CLIENT TESTIMONIALS ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mt-2">
            <SplitTextReveal text="CLIENT" className="inline-block" mode="letter-stagger" />{" "}
            <span className="text-stroke-brand inline-block">
              <SplitTextReveal text="REVIEWS" mode="letter-stagger" delay={0.12} />
            </span>
          </h2>
          <p className="text-neutral-700 text-sm md:text-base mt-3 leading-relaxed">
            Read how our principal designers deliver beautiful layouts, exceptional space planning, and high-end project coordination.
          </p>
        </div>

        {/* Carousel Container (Full-width below text) */}
        <div className="w-full max-w-5xl flex flex-col gap-8 overflow-hidden items-center">
          
          {/* Viewport Frame with Left & Right Vignette Masks */}
          <div className="relative overflow-hidden py-4 w-full rounded-3xl">
            {/* Soft Gradient Vignette Overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-linear-to-r from-[#f7f4ef] via-[#f7f4ef]/40 to-transparent pointer-events-none z-20" />
            <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-linear-to-l from-[#f7f4ef] via-[#f7f4ef]/40 to-transparent pointer-events-none z-20" />

            <Swiper
              onSwiper={setSwiper}
              onSlideChange={(s) => setActiveIndex(s.realIndex % TESTIMONIALS.length)}
              loop={true}
              centeredSlides={true}
              slidesPerView={1.2}
              spaceBetween={16}
              breakpoints={{
                640: {
                  slidesPerView: 1.4,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 1.7,
                  spaceBetween: 24,
                }
              }}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
              }}
              speed={800}
              modules={[Autoplay, Navigation]}
              className="reviews-swiper"
            >
              {TRIPLE_TESTIMONIALS.map((testimonial, index) => {
                const uniqueKey = `${testimonial.id}-${index}`;
                const isCurrentActive = activeIndex === (index % TESTIMONIALS.length);
               
                return (
                  <SwiperSlide key={uniqueKey} className="py-4">
                    <div
                      className={`group relative overflow-hidden rounded-3xl p-6 min-h-[220px] w-full flex flex-col justify-between border select-none transition-all duration-500 ease-out cursor-pointer ${
                        isCurrentActive
                          ? "border-[#5e4028]/35 shadow-lg bg-white scale-100 opacity-100"
                          : "border-[#5e4028]/10 bg-[#f7f4ef]/30 scale-90 opacity-40 pointer-events-none"
                      }`}
                    >
                      {/* Atmospheric double quote watermark inside active cards */}
                      <div className={`absolute top-4 right-6 text-[#5e4028] font-serif text-[120px] leading-none pointer-events-none select-none transition-opacity duration-500 ${
                        isCurrentActive ? "opacity-[0.06]" : "opacity-0"
                      }`}>
                        “
                      </div>

                      {/* Header block with tag and rating */}
                      <div className="flex items-center justify-between z-10">
                        <span className="text-[9px] font-bold text-[#5e4028] bg-[#5e4028]/10 border border-[#5e4028]/20 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                          {testimonial.tag}
                        </span>
                        <div className="flex gap-0.5">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <svg key={i} className="w-3.5 h-3.5 text-[#5e4028] fill-[#5e4028]" viewBox="0 0 20 20" fill="currentColor">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>

                      {/* Main Quote Content */}
                      <p className="text-xs sm:text-[13px] font-semibold text-[#263238] leading-relaxed text-left italic z-10 mt-4 grow">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>

                      {/* Footer block with author profile */}
                      <div className="flex items-center gap-3 mt-4 border-t border-slate-100 pt-4 z-10">
                        <div className="w-8 h-8 rounded-full bg-[#5e4028]/10 border border-[#5e4028]/20 flex items-center justify-center font-black text-[#5e4028] text-xs shrink-0">
                          {testimonial.author.charAt(0)}
                        </div>
                        <div className="text-left min-w-0">
                          <h4 className="text-xs font-black text-[#263238] truncate">{testimonial.author}</h4>
                          <p className="text-[9px] text-slate-500 font-bold mt-0.5 truncate uppercase tracking-wide">
                            {testimonial.role}, <span className="text-[#5e4028]">{testimonial.company}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          {/* Centered Slider Navigation Controllers */}
          <div className="flex items-center justify-center gap-4 z-20">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-slate-200 bg-white text-[#263238] flex items-center justify-center hover:bg-[#5e4028] hover:border-[#5e4028] hover:text-white transition-all duration-300 transform active:scale-95 group cursor-pointer shadow-sm"
              aria-label="Previous review"
            >
              <svg className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-slate-200 bg-white text-[#263238] flex items-center justify-center hover:bg-[#5e4028] hover:border-[#5e4028] hover:text-white transition-all duration-300 transform active:scale-95 group cursor-pointer shadow-sm"
              aria-label="Next review"
            >
              <svg className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
