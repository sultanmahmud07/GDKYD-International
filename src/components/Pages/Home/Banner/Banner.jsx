"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  MdArrowBackIos,
  MdArrowForward,
  MdArrowForwardIos,
  MdOutlineRequestQuote,
  MdOutlineSpeed,
  MdPrecisionManufacturing,
  MdSupportAgent,
  MdVerifiedUser,
} from "react-icons/md";
import fallbackImg from "../../../../../public/assets/home-img/factory-bg.jpg";

const SLIDE_DURATION_MS = 6500;

const DEFAULT_HIGHLIGHTS = [
  { icon: MdVerifiedUser, label: "ISO 9001 & CE Certified" },
  { icon: MdOutlineSpeed, label: "High-Speed Ultrasonic Lines" },
  { icon: MdSupportAgent, label: "Global Engineering Support" },
];

const contentContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const blockItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.24, ease: "easeIn" },
  },
};

const letterContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.018,
      delayChildren: 0.04,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.008,
      staggerDirection: -1,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(3px)",
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

const Banner = ({ data = [] }) => {
  const slides = useMemo(() => {
    return Array.isArray(data) ? data.filter(Boolean) : [];
  }, [data]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = slides.length;
  const safeIndex =
    totalSlides > 0 && activeIndex < totalSlides ? activeIndex : 0;
  const currentSlide = slides[safeIndex];

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [totalSlides, isPaused]);

  if (totalSlides === 0) {
    return null;
  }

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const badgeText =
    currentSlide?.badge_en || "Medical & Nonwoven Machinery Manufacturer";
  const ctaLabel = currentSlide?.ctaText_en || "Explore Machines";
  const ctaHref = currentSlide?.ctaLink || "/product";
  const titleText = currentSlide?.title_en || "";
  const titleWords = titleText ? titleText.split(" ") : [];

  const dynamicHighlights =
    Array.isArray(currentSlide?.highlights) && currentSlide.highlights.length > 0
      ? currentSlide.highlights.slice(0, 3).map((item, idx) => ({
        icon: DEFAULT_HIGHLIGHTS[idx % DEFAULT_HIGHLIGHTS.length].icon,
        label: typeof item === "string" ? item : item?.label || "",
      }))
      : DEFAULT_HIGHLIGHTS;

  return (
    <section
      aria-label="Home Hero Banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[97dvh] flex flex-col pt-14 md:pt-[108px] bg-white"
    >
      <div className="relative w-full flex-1 overflow-hidden bg-secondary flex flex-col justify-between">
        {/* Smooth Overlapping Image Crossfade + Gentle Ken Burns Motion */}
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide?._id || safeIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.9, ease: "easeInOut" },
              scale: { duration: 7, ease: "easeOut" },
            }}
            className="absolute inset-0 z-0"
          >
            <Image
              src={currentSlide?.image || fallbackImg}
              alt={titleText || "KYD Medical Machinery"}
              fill
              sizes="100vw"
              priority={safeIndex === 0}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Left-Weighted Navy Gradient Scrim (Keeps Right Side Image Clear) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0F2854]/92 via-[#0F2854]/68 to-[#0F2854]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0F2854]/80 via-transparent to-[#0F2854]/20"
        />

        {/* Main Left-Aligned Dynamic Content (Staggered One-by-One + Letter-by-Letter Title) */}
        <div className="main_container relative z-10 flex-1 flex items-center py-12 md:py-16">
          <div className="max-w-2xl w-full text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${currentSlide?._id || safeIndex}`}
                variants={contentContainerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col items-start gap-5"
              >
                {/* 1. Eyebrow Badge */}
                <motion.div
                  variants={blockItemVariants}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm"
                >
                  <MdPrecisionManufacturing
                    size={16}
                    className="text-[#86BCFC] shrink-0"
                  />
                  <span className="text-[10px]  font-semibold uppercase tracking-wider text-[#86BCFC]">
                    {badgeText}
                  </span>
                </motion.div>

                {/* 2. Dynamic Heading — Letters Come In & Exit One by One */}
                {titleText && (
                  <motion.h1
                    variants={letterContainerVariants}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-white leading-[1.14] tracking-tight border-l-4 border-[#86BCFC] pl-4 sm:pl-5"
                  >
                    <span className="sr-only">{titleText}</span>
                    <span aria-hidden="true" className="inline">
                      {titleWords.map((word, wordIdx) => (
                        <span key={`${word}-${wordIdx}`}>
                          <span className="inline-block whitespace-nowrap">
                            {Array.from(word).map((char, charIdx) => (
                              <motion.span
                                key={`${wordIdx}-${charIdx}`}
                                variants={letterVariants}
                                className="inline-block"
                              >
                                {char}
                              </motion.span>
                            ))}
                          </span>
                          {wordIdx < titleWords.length - 1 ? " " : ""}
                        </span>
                      ))}
                    </span>
                  </motion.h1>
                )}

                {/* 3. Dynamic Description */}
                {currentSlide?.description_en && (
                  <motion.p
                    variants={blockItemVariants}
                    className="text-slate-100/95 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-normal"
                  >
                    {currentSlide.description_en}
                  </motion.p>
                )}

                {/* 4. CTA Buttons */}
                <motion.div
                  variants={blockItemVariants}
                  className="flex flex-wrap items-center gap-3.5 pt-2"
                >
                  <Link
                    href={ctaHref}
                    className="group inline-flex items-center gap-2.5 bg-primary hover:bg-[#1976D3] text-white text-sm font-semibold px-6 sm:px-7 py-3.5 rounded-full shadow-[0_12px_28px_rgba(6,74,155,0.45)] transition-all duration-300"
                  >
                    <span>{ctaLabel}</span>
                    <MdArrowForward
                      size={17}
                      className="group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-all duration-300"
                  >
                    <MdOutlineRequestQuote
                      size={17}
                      className="text-[#86BCFC]"
                    />
                    <span>Request a Quote</span>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Glassmorphic Icon Highlights + Smooth Slide Navigation */}
        <div className="relative z-10 border-t border-white/15 bg-[#0F2854]/45 backdrop-blur-sm">
          <div className="main_container py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-4">
            {/* Left Engineering Highlights with Staggered Slide Transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`highlights-${currentSlide?._id || safeIndex}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {dynamicHighlights.map(({ icon: Icon, label }, idx) => (
                  <div
                    key={`${label}-${idx}`}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 font-medium"
                  >
                    <span className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#86BCFC] shrink-0">
                      <Icon size={15} />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Right Slider Controls */}
            {totalSlides > 1 && (
              <div className="flex items-center gap-3 ml-auto">
                <div className="flex items-center gap-1.5 mr-1">
                  {slides.map((slide, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={slide?._id || idx}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${isActive
                          ? "w-7 bg-[#86BCFC]"
                          : "w-2 bg-white/40 hover:bg-white/75"
                          }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous banner slide"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary border border-white/20 text-white flex items-center justify-center pl-1 transition-colors duration-200 cursor-pointer"
                >
                  <MdArrowBackIos size={13} />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next banner slide"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary border border-white/20 text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  <MdArrowForwardIos size={13} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
