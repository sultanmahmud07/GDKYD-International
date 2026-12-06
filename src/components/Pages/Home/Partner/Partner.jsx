"use client";

import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { PhotoSlider } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import PartnerCard from "../../About/OurPartner/PartnerCard";

const Partners = ({ ourPartners = [] }) => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewerIndex, setViewerIndex] = useState(null);

  const activePartners = (Array.isArray(ourPartners) ? ourPartners : []).filter(
    (partner) => (!partner?.status || partner.status === "active") && partner?.image
  );

  const count = activePartners.length;
  if (count === 0) {
    return null;
  }

  const desktopSlides = Math.min(5, count);
  const mediumSlides = Math.min(4, count);
  const tabletSlides = Math.min(3, count);
  const mobileSlides = Math.min(2, count);

  const settings = {
    dots: false,
    infinite: count > desktopSlides,
    rows: 1,
    speed: 700,
    autoplay: count > 1,
    autoplaySpeed: 3000,
    slidesToShow: desktopSlides,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
    pauseOnFocus: true,
    cssEase: "cubic-bezier(0.22, 1, 0.36, 1)",
    beforeChange: (_, next) => setCurrentSlide(next),
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: mediumSlides,
          infinite: count > mediumSlides,
          autoplay: count > 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: tabletSlides,
          infinite: count > tabletSlides,
          autoplay: count > 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: mobileSlides,
          infinite: count > mobileSlides,
          autoplay: count > 1,
        },
      },
    ],
  };

  const progressSteps = Math.max(1, count);
  const indicatorWidthPct = 100 / progressSteps;
  const indicatorLeftPct = (currentSlide % progressSteps) * indicatorWidthPct;

  const lightboxImages = activePartners.map((partner, i) => ({
    key: partner?._id || i,
    src: partner.image,
    name: partner?.name_en || "Partner",
  }));

  return (
    <section
      className="py-8 md:py-16 bg-white border-t border-slate-100"
      aria-roledescription="carousel"
      aria-label="Global partners"
    >
      <div className="main_container ">
        {/* Header Row (Centered title + slide controls like Category slider) */}
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 mb-3 md:mb-10">
          <div className="text-center sm:text-left">
            <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-[10px] md:text-xs font-bold uppercase tracking-wider rounded-full mb-2">
              Trusted Worldwide
            </span>
            <h2 className="text-xl md:text-4xl font-bold text-[#252B42] tracking-tight">
              Our Global Partners
            </h2>
          </div>

          {count > 1 && (
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => sliderRef.current?.slickPrev()}
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                aria-label="Previous partner slide"
              >
                <MdArrowBack size={18} />
              </button>
              <button
                type="button"
                onClick={() => sliderRef.current?.slickNext()}
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                aria-label="Next partner slide"
              >
                <MdArrowForward size={18} />
              </button>
            </div>
          )}
        </div>

        {/* One-Row Slider */}
        <div className="-mx-1.5 sm:-mx-2.5">
          <Slider ref={sliderRef} {...settings}>
            {activePartners.map((partner, index) => (
              <div key={partner?._id || index} className="px-1.5 sm:px-2.5 py-3 outline-none">
                <PartnerCard
                  part={partner}
                  onClick={() => setViewerIndex(index)}
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* Bottom Progress Track (matching Category slider) */}
        <div className="mt-7 md:mt-8">
          <div
            className="relative w-full h-[2px] bg-slate-200 overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              className="absolute top-0 bottom-0 bg-[#064a9b] transition-all duration-500 ease-out rounded-full"
              style={{
                width: `${indicatorWidthPct}%`,
                left: `${indicatorLeftPct}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Large Image Lightbox */}
      <PhotoSlider
        images={lightboxImages}
        visible={viewerIndex !== null}
        onClose={() => setViewerIndex(null)}
        index={viewerIndex ?? 0}
        onIndexChange={setViewerIndex}
        photoClassName="bg-white rounded-xl p-6 sm:p-10 shadow-2xl"
        overlayRender={({ index }) => {
          const item = lightboxImages[index];
          if (!item?.name) return null;
          return (
            <div className="bg-black/65 backdrop-blur-sm text-white text-sm font-semibold px-4 py-1.5 rounded-full">
              {item.name}
            </div>
          );
        }}
      />
    </section>
  );
};

export default Partners;
