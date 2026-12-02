"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

const Partners = ({ ourPartners = [] }) => {
  const partners = Array.isArray(ourPartners) ? ourPartners : [];
  const count = partners.length;

  if (count === 0) {
    return null;
  }

  const desktopSlides = Math.min(5, count);
  const largeSlides = Math.min(4, count);
  const tabletSlides = Math.min(3, count);
  const mobileSlides = Math.min(2, count);

  const settings = {
    dots: false,
    infinite: count > desktopSlides,
    speed: 800,
    slidesToShow: desktopSlides,
    slidesToScroll: 1,
    autoplay: count > 1,
    autoplaySpeed: 3000,
    arrows: false,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: largeSlides,
          infinite: count > largeSlides,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: tabletSlides,
          infinite: count > tabletSlides,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: mobileSlides,
          infinite: count > mobileSlides,
        },
      },
    ],
  };

  return (
    <section className="py-12 md:py-16 bg-white border-t border-slate-100">
      <div className="main_container">
        <div className="text-center mb-8 md:mb-10">
          <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-2.5">
            Trusted Worldwide
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#252B42]">
            Our Global Partners
          </h2>
        </div>

        <div className="-mx-2.5">
          <Slider {...settings}>
            {partners.map((partner, i) => {
              const name = partner?.name_en || "Partner logo";
              return (
                <div key={partner?._id || i} className="px-2.5 py-2 outline-none">
                  <div className="h-32 md:h-40 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-[#064a9b]/30 shadow-xs hover:shadow-md flex items-center justify-center p-5 md:p-6 group transition-all duration-300">
                    <div className="relative w-full h-full max-w-[220px]">
                      <Image
                        src={partner?.image}
                        alt={name}
                        fill
                        sizes="(max-width: 768px) 160px, 220px"
                        className="object-contain opacity-100 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Partners;
