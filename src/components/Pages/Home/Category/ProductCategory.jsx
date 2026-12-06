"use client";
import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import CategoryCard from "./CategoryCard";

const ProductCategory = ({ categories = [] }) => {
  const desktopSliderRef = useRef(null);
  const mobileSliderRef = useRef(null);
  const [desktopSlide, setDesktopSlide] = useState(0);
  const [mobileSlide, setMobileSlide] = useState(0);

  const activeCategories = (Array.isArray(categories) ? categories : []).filter(
    (cat) => !cat?.status || cat.status === "active"
  );

  const count = activeCategories.length;
  if (count === 0) {
    return null;
  }

  const totalProducts = activeCategories.reduce(
    (sum, cat) => sum + (Array.isArray(cat?.products) ? cat.products.length : 0),
    0
  );

  // Desktop: 3 columns x 2 rows (6 cards in view). If 2..6 items exist, repeat once
  // so every slot of the 3x2 grid is filled and auto-loop scrolls continuously.
  const desktopItems =
    count >= 2 && count <= 6
      ? [...activeCategories, ...activeCategories]
      : activeCategories;

  const desktopColumns = [];
  if (count === 1) {
    desktopColumns.push([desktopItems[0]]);
  } else {
    for (let i = 0; i < desktopItems.length; i += 2) {
      desktopColumns.push(desktopItems.slice(i, i + 2));
    }
  }

  const desktopColumnCount = desktopColumns.length;
  const desktopSlidesToShow = Math.min(3, desktopColumnCount);

  const desktopSettings = {
    dots: false,
    infinite: desktopColumnCount > desktopSlidesToShow,
    rows: 1,
    speed: 700,
    autoplay: desktopColumnCount > desktopSlidesToShow,
    autoplaySpeed: 3000,
    slidesToShow: desktopSlidesToShow,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
    pauseOnFocus: true,
    cssEase: "cubic-bezier(0.22, 1, 0.36, 1)",
    beforeChange: (_, next) => setDesktopSlide(next),
  };

  // Tablet (2 cards) & Mobile (1 card per slide) horizontal auto-loop
  const tabletSlidesToShow = Math.min(2, count);
  const mobileSettings = {
    dots: false,
    infinite: count > tabletSlidesToShow,
    rows: 1,
    speed: 650,
    autoplay: count > 1,
    autoplaySpeed: 3000,
    slidesToShow: tabletSlidesToShow,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
    pauseOnFocus: true,
    cssEase: "cubic-bezier(0.22, 1, 0.36, 1)",
    beforeChange: (_, next) => setMobileSlide(next),
    responsive: [
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          infinite: count > 1,
          autoplay: count > 1,
        },
      },
    ],
  };

  const desktopSteps = Math.max(1, desktopColumnCount);
  const desktopWidthPct = 100 / desktopSteps;
  const desktopLeftPct = (desktopSlide % desktopSteps) * desktopWidthPct;

  const mobileSteps = Math.max(1, count);
  const mobileWidthPct = 100 / mobileSteps;
  const mobileLeftPct = (mobileSlide % mobileSteps) * mobileWidthPct;

  return (
    <section
      className="py-7 sm:py-12 md:py-16 bg-white"
      aria-roledescription="carousel"
      aria-label="Product categories"
    >
      <div className="main_container">
        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 md:mb-10 gap-3 sm:gap-4">
          <h2 className="text-xl md:text-4xl font-bold text-[#252B42] tracking-tight">
            Product categories
          </h2>

          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 sm:gap-5">
            <Link
              href="/product"
              className="text-xs md:text-sm font-medium uppercase tracking-wider text-slate-500 hover:text-[#064a9b] transition-colors"
            >
              <span className="font-bold text-[#064a9b] underline underline-offset-4 decoration-2 mr-1.5">
                {totalProducts > 0 ? `${totalProducts}+` : `${count}+`}
              </span>
              <span>INDUSTRIAL MACHINERY</span>
            </Link>

            {count > 1 && (
              <>
                {/* Desktop Prev/Next */}
                {desktopColumnCount > desktopSlidesToShow && (
                  <div className="hidden lg:flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => desktopSliderRef.current?.slickPrev()}
                      className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                      aria-label="Previous category slide"
                    >
                      <MdArrowBack size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => desktopSliderRef.current?.slickNext()}
                      className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                      aria-label="Next category slide"
                    >
                      <MdArrowForward size={18} />
                    </button>
                  </div>
                )}

                {/* Tablet & Mobile Prev/Next */}
                <div className="flex lg:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={() => mobileSliderRef.current?.slickPrev()}
                    className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                    aria-label="Previous category slide"
                  >
                    <MdArrowBack size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => mobileSliderRef.current?.slickNext()}
                    className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#064a9b] hover:text-white hover:border-[#064a9b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
                    aria-label="Next category slide"
                  >
                    <MdArrowForward size={18} />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* --- DESKTOP SLIDER: 3 Columns x 2 Rows --- */}
        <div className="hidden lg:block">
          <div className="-mx-2.5">
            <Slider ref={desktopSliderRef} {...desktopSettings}>
              {desktopColumns.map((pair, colIndex) => (
                <div key={`desktop-col-${colIndex}`} className="outline-none">
                  <div className="flex flex-col">
                    {pair.map((part, rowIndex) => (
                      <CategoryCard
                        key={`desktop-${part?._id || part?.slug || rowIndex}-${colIndex}-${rowIndex}`}
                        part={part}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          <div className="mt-8">
            <div
              className="relative w-full h-[2px] bg-slate-200 overflow-hidden rounded-full"
              aria-hidden="true"
            >
              <div
                className="absolute top-0 bottom-0 bg-[#064a9b] transition-all duration-500 ease-out rounded-full"
                style={{
                  width: `${desktopWidthPct}%`,
                  left: `${desktopLeftPct}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* --- TABLET / MOBILE SLIDER: 1 Card (Mobile) / 2 Cards (Tablet) --- */}
        <div className="lg:hidden">
          <div className="-mx-2">
            <Slider ref={mobileSliderRef} {...mobileSettings}>
              {activeCategories.map((part, i) => (
                <CategoryCard
                  key={`mobile-${part?._id || part?.slug || i}`}
                  part={part}
                />
              ))}
            </Slider>
          </div>

          <div className="mt-6">
            <div
              className="relative w-full h-[2px] bg-slate-200 overflow-hidden rounded-full"
              aria-hidden="true"
            >
              <div
                className="absolute top-0 bottom-0 bg-[#064a9b] transition-all duration-500 ease-out rounded-full"
                style={{
                  width: `${mobileWidthPct}%`,
                  left: `${mobileLeftPct}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategory;
