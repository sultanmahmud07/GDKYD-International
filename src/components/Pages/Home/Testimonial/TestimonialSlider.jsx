"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ImQuotesLeft, ImQuotesRight } from "react-icons/im";
import { TiStarFullOutline } from "react-icons/ti";
import {
  MdArrowBack,
  MdArrowForward,
  MdPause,
  MdPlayArrow,
  MdVerified,
} from "react-icons/md";

const CARD_HEIGHT = 92;
const CARD_GAP = 14;
const STEP_OFFSET = CARD_HEIGHT + CARD_GAP;
const VISIBLE_COUNT = 3;

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "C"
  );
}

const ClientAvatar = ({ name, profile }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(profile && profile.trim()) && !imgFailed;

  return (
    <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full overflow-hidden ring-2 ring-[#064a9b]/15 bg-[#064a9b]/10 flex items-center justify-center">
      {showImage ? (
        <Image
          width={112}
          height={112}
          src={profile}
          alt={name || "Client profile"}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="text-[#064a9b] font-bold text-sm sm:text-base tracking-wide">
          {getInitials(name)}
        </span>
      )}
    </div>
  );
};

const TestimonialSlider = ({
  reviews = [],
  title = "Happy Clients",
  description,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const directionRef = useRef(1);
  const prefersReducedMotion = useReducedMotion();

  const count = reviews.length;
  const safeIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;
  const activeReview = reviews[safeIndex];

  // Auto-advance down and back up in a smooth loop when > 1 review
  useEffect(() => {
    if (count <= 1 || isPaused || isHoveredOrFocused || prefersReducedMotion) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        let next = prev + directionRef.current;
        if (next >= count) {
          directionRef.current = -1;
          next = Math.max(0, count - 2);
        } else if (next < 0) {
          directionRef.current = 1;
          next = Math.min(count - 1, 1);
        }
        return next;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [count, isPaused, isHoveredOrFocused, prefersReducedMotion]);

  if (count === 0) {
    return null;
  }

  const handleSelect = (index) => {
    if (index > safeIndex) {
      directionRef.current = 1;
    } else if (index < safeIndex) {
      directionRef.current = -1;
    }
    setActiveIndex(index);
  };

  // Keep the 3-card vertical window smoothly centered on the active client
  const maxStart = Math.max(0, count - VISIBLE_COUNT);
  const windowStart = Math.min(Math.max(0, safeIndex - 1), maxStart);
  const listViewportHeight =
    Math.min(count, VISIBLE_COUNT) * CARD_HEIGHT +
    Math.max(0, Math.min(count, VISIBLE_COUNT) - 1) * CARD_GAP;

  const clampedRating = Math.max(
    0,
    Math.min(5, Number(activeReview?.rating) || 5)
  );

  return (
    <section
      className="relative py-8 md:py-24 bg-white overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocusCapture={() => setIsHoveredOrFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsHoveredOrFocused(false);
        }
      }}
    >
      {/* Background Decorative Vector Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="testimonial_float_slow absolute -top-24 -right-24 w-[420px] h-[420px] md:w-[540px] md:h-[540px] text-[#064a9b]/[0.04]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <path
            fill="currentColor"
            d="M417.5,311Q381,372,320,404.5Q259,437,187,420.5Q115,404,79.5,339.5Q44,275,65.5,204Q87,133,149,89Q211,45,286,58.5Q361,72,407.5,141Q454,210,417.5,311Z"
          />
        </svg>

        <svg
          className="testimonial_float_reverse absolute -bottom-28 -left-24 w-[380px] h-[380px] md:w-[480px] md:h-[480px] text-[#86BCFC]/[0.14]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <path
            fill="currentColor"
            d="M431,297Q401,344,358.5,382Q316,420,250.5,431Q185,442,134.5,394.5Q84,347,63.5,280.5Q43,214,83.5,156Q124,98,191,71Q258,44,327,71Q396,98,428.5,174Q461,250,431,297Z"
          />
        </svg>

        <svg
          className="hidden md:block absolute top-14 left-10 w-32 h-32 text-[#064a9b]/10"
          viewBox="0 0 120 120"
          fill="none"
        >
          <defs>
            <pattern
              id="testimonial-dots"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="3" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="120" height="120" fill="url(#testimonial-dots)" />
        </svg>
      </div>

      <div className="main_container relative z-10">
        <div className="w-full md:max-w-6xl mx-auto">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
            <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              Client Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#252B42] tracking-tight">
              {title}
            </h2>
            {description && (
              <p className="text-slate-500 text-sm md:text-base mt-2.5">
                {description}
              </p>
            )}
          </div>

          {/* Two-Column Interactive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT: Vertical Auto-Scrolling Client List */}
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden"
                style={{ height: `${listViewportHeight}px` }}
              >
                <motion.div
                  className="flex flex-col"
                  style={{ gap: `${CARD_GAP}px` }}
                  animate={{ y: -(windowStart * STEP_OFFSET) }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  {reviews.map((review, index) => {
                    const isActive = index === safeIndex;
                    return (
                      <button
                        key={review?._id || index}
                        type="button"
                        onClick={() => handleSelect(index)}
                        aria-current={isActive ? "true" : undefined}
                        style={{ height: `${CARD_HEIGHT}px` }}
                        className={`group relative w-full text-left px-5 rounded-md border flex items-center gap-4 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b] ${isActive
                          ? "bg-white border-[#064a9b]/40 shadow-[0_10px_30px_rgba(6,74,155,0.10)]"
                          : "bg-white/80 border-slate-200/80 hover:border-[#064a9b]/30 hover:bg-white shadow-2xs"
                          }`}
                      >
                        {/* Active left accent bar */}
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full transition-all duration-300 ${isActive
                            ? "bg-[#064a9b] opacity-100"
                            : "bg-transparent opacity-0"
                            }`}
                        />

                        <ClientAvatar
                          name={review?.name}
                          profile={review?.profile}
                        />

                        <div className="min-w-0 flex-1">
                          <h3
                            className={`font-bold text-base sm:text-lg leading-snug truncate transition-colors ${isActive
                              ? "text-[#064a9b]"
                              : "text-[#0F2854] group-hover:text-[#064a9b]"
                              }`}
                          >
                            {review?.name}
                          </h3>
                          {review?.role && (
                            <p className="text-xs sm:text-sm text-slate-500 truncate mt-0.5">
                              {review.role}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              </div>
            </div>

            {/* RIGHT: Active Review Quote Card + Integrated Controls */}
            <div className="lg:col-span-7">
              <div
                className="relative bg-white rounded-2xl border border-slate-200/80 shadow-[0_14px_40px_rgba(15,40,84,0.07)] p-6 sm:p-8 md:p-10 overflow-hidden"
                aria-live="polite"
                role="group"
                aria-roledescription="slide"
                aria-label={`${safeIndex + 1} of ${count}`}
              >
                {/* Top Brand Accent Line */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0F2854] via-[#064a9b] to-[#86BCFC]"
                />

                {/* Subtle Decorative Quote Watermark */}
                <ImQuotesRight
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-6 right-6 text-6xl md:text-7xl text-[#064a9b]/[0.05]"
                />

                {/* Card Top Header: Quote Icon Badge + Verified Star Rating Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-[#064a9b]/10 text-[#064a9b] flex items-center justify-center shrink-0">
                    <ImQuotesLeft aria-hidden="true" size={20} />
                  </div>

                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F8FAFC] border border-slate-200/80"
                    aria-label={`Rated ${clampedRating} out of 5`}
                  >
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-sm ${
                            i < clampedRating
                              ? "text-amber-400"
                              : "text-slate-200"
                          }`}
                        >
                          <TiStarFullOutline />
                        </span>
                      ))}
                    </div>
                    <span className="h-3 w-px bg-slate-200" aria-hidden="true" />
                    <span className="text-xs font-bold text-[#0F2854] tabular-nums">
                      {clampedRating.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Animated Quote & Author Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReview?._id || safeIndex}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="relative z-10"
                  >
                    <blockquote className="text-[#0F2854]/90 text-base sm:text-lg md:text-[19px] leading-relaxed font-normal min-h-[104px] sm:min-h-[116px] flex items-center mb-6">
                      <span>&ldquo;{activeReview?.comment}&rdquo;</span>
                    </blockquote>

                    {/* Card Footer: Author Profile + Controls */}
                    <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <ClientAvatar
                          name={activeReview?.name}
                          profile={activeReview?.profile}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="font-bold text-sm sm:text-base text-[#0F2854] truncate">
                              {activeReview?.name}
                            </p>
                            <MdVerified
                              size={15}
                              className="text-[#064a9b] shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                          {activeReview?.role && (
                            <p className="text-xs sm:text-sm text-slate-500 truncate">
                              {activeReview.role}
                            </p>
                          )}
                        </div>
                      </div>

                      {count > 1 && (
                        <div className="flex items-center gap-2 ml-auto shrink-0">
                          <nav
                            aria-label="Choose a testimonial"
                            className="hidden sm:flex items-center gap-1.5 mr-2"
                          >
                            {reviews.map((review, index) => {
                              const isActive = index === safeIndex;
                              return (
                                <button
                                  key={review?._id || index}
                                  type="button"
                                  onClick={() => handleSelect(index)}
                                  aria-current={isActive ? "true" : undefined}
                                  aria-label={`Show review by ${review?.name || `client ${index + 1}`}`}
                                  className="p-1 cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b] rounded-full"
                                >
                                  <span
                                    className={`block h-2 rounded-full transition-all duration-300 ${
                                      isActive
                                        ? "w-6 bg-[#064a9b]"
                                        : "w-2 bg-slate-200 hover:bg-[#064a9b]/40"
                                    }`}
                                  />
                                </button>
                              );
                            })}
                          </nav>

                          <button
                            type="button"
                            onClick={() =>
                              handleSelect((safeIndex - 1 + count) % count)
                            }
                            aria-label="Previous testimonial"
                            className="w-8 h-8 rounded-full border border-slate-200 bg-white text-[#0F2854] hover:text-white hover:bg-[#064a9b] hover:border-[#064a9b] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                          >
                            <MdArrowBack size={15} />
                          </button>

                          {!prefersReducedMotion && (
                            <button
                              type="button"
                              onClick={() => setIsPaused((prev) => !prev)}
                              aria-label={
                                isPaused
                                  ? "Play testimonial auto-scroll"
                                  : "Pause testimonial auto-scroll"
                              }
                              title={isPaused ? "Play" : "Pause"}
                              className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#064a9b] hover:border-[#064a9b] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                            >
                              {isPaused ? (
                                <MdPlayArrow size={16} />
                              ) : (
                                <MdPause size={15} />
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              handleSelect((safeIndex + 1) % count)
                            }
                            aria-label="Next testimonial"
                            className="w-8 h-8 rounded-full border border-slate-200 bg-white text-[#0F2854] hover:text-white hover:bg-[#064a9b] hover:border-[#064a9b] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                          >
                            <MdArrowForward size={15} />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
