"use client";
import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

import { ImQuotesRight } from "react-icons/im";
import { TiStarFullOutline } from "react-icons/ti";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const MAX_TEXT_LENGTH = 150;

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "C";
}

const TestimonialCard = ({ name, role, comment, rating = 5, profile }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const clampedRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const text = comment || "";
  const isLong = text.length > MAX_TEXT_LENGTH;
  const showAvatarImage = Boolean(profile && profile.trim()) && !imgFailed;

  return (
    <div className="px-3 py-4 h-full">
      <article className="group relative bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200/80 hover:border-[#064a9b]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between overflow-hidden">
        {/* Top Rating + Quote Watermark */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full">
              <div className="flex items-center gap-0.5" aria-label={`Rated ${clampedRating} out of 5`}>
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`${
                      i < clampedRating ? "text-amber-400" : "text-slate-200"
                    } text-sm`}
                  >
                    <TiStarFullOutline />
                  </span>
                ))}
              </div>
              <span className="text-xs font-bold text-amber-700 tabular-nums">
                {clampedRating.toFixed(1)}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="text-[#064a9b]/10 text-4xl md:text-5xl transition-transform duration-300 group-hover:scale-110 group-hover:text-[#064a9b]/20"
            >
              <ImQuotesRight />
            </span>
          </div>

          {/* Review Comment */}
          <blockquote className="text-slate-700 text-sm md:text-[15px] leading-relaxed">
            &ldquo;
            {isExpanded || !isLong
              ? text
              : `${text.slice(0, MAX_TEXT_LENGTH).trimEnd()}...`}
            &rdquo;
          </blockquote>

          {isLong && (
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => setIsExpanded((prev) => !prev)}
              className="mt-3 text-xs font-bold text-[#064a9b] uppercase tracking-wider hover:text-[#053a7a] transition-colors cursor-pointer"
            >
              {isExpanded ? "Read Less" : "Read Full Review"}
            </button>
          )}
        </div>

        {/* Reviewer Profile Footer */}
        <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-slate-100">
          <div className="relative w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-full overflow-hidden ring-2 ring-[#064a9b]/15 bg-[#064a9b]/10 flex items-center justify-center">
            {showAvatarImage ? (
              <Image
                width={112}
                height={112}
                src={profile}
                alt={name || "Client profile"}
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-[#064a9b] font-bold text-sm md:text-base tracking-wide">
                {getInitials(name)}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h3 className="text-[#252B42] font-bold text-base md:text-lg leading-tight truncate">
              {name}
            </h3>
            {role && (
              <p className="text-xs md:text-sm text-slate-500 font-medium truncate mt-0.5">
                {role}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#064a9b] group-hover:w-full transition-all duration-500" />
      </article>
    </div>
  );
};

const TestimonialSlider = ({ reviews = [], title, description }) => {
  const sliderRef = useRef(null);
  const count = reviews.length;
  const desktopSlides = Math.min(3, Math.max(1, count));
  const tabletSlides = Math.min(2, Math.max(1, count));

  const settings = {
    dots: false,
    infinite: count > desktopSlides,
    speed: 500,
    slidesToShow: desktopSlides,
    slidesToScroll: 1,
    arrows: false,
    autoplay: count > desktopSlides,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: tabletSlides,
          infinite: count > tabletSlides,
          autoplay: count > tabletSlides,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          infinite: count > 1,
          autoplay: count > 1,
        },
      },
    ],
  };

  return (
    <section
      className="py-14 md:py-20 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9]"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className="main_container">
        {/* Header Section: Title + Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-10 gap-6">
          <div className="max-w-2xl text-center md:text-left">
            <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              Client Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#252B42] mb-3 leading-tight">
              {title}
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              {description}
            </p>
          </div>

          {count > 1 && (
            <div className="flex gap-3 justify-center md:justify-end shrink-0">
              <button
                type="button"
                onClick={() => sliderRef.current?.slickPrev()}
                className="w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-all duration-300 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                aria-label="Previous testimonial"
              >
                <MdArrowBack size={20} />
              </button>
              <button
                type="button"
                onClick={() => sliderRef.current?.slickNext()}
                className="w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-all duration-300 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                aria-label="Next testimonial"
              >
                <MdArrowForward size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Slider */}
        <div className="testimonial_slider -mx-3">
          <Slider ref={sliderRef} {...settings}>
            {reviews.map((review, i) => (
              <TestimonialCard
                key={review?._id || i}
                name={review?.name}
                role={review?.role}
                comment={review?.comment}
                rating={review?.rating}
                profile={review?.profile}
              />
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
