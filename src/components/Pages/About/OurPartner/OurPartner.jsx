"use client";

import { useState } from "react";
import { PhotoSlider } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import PartnerCard from "./PartnerCard";

const OurPartner = ({ ourPartners = [] }) => {
  const [viewerIndex, setViewerIndex] = useState(null);

  const activePartners = (Array.isArray(ourPartners) ? ourPartners : []).filter(
    (partner) => (!partner?.status || partner.status === "active") && partner?.image
  );

  if (activePartners.length === 0) {
    return null;
  }

  const half = Math.ceil(activePartners.length / 2);
  const firstRow = activePartners.slice(0, half);
  const secondRow = activePartners.slice(half);

  const lightboxImages = activePartners.map((partner, i) => ({
    key: partner?._id || i,
    src: partner.image,
    name: partner?.name_en || "Global Partner",
  }));

  return (
    <section className="py-12 md:py-16 bg-white border-t border-slate-100 overflow-hidden">
      <div className="main_container mb-8 md:mb-10 text-center">
        <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-2">
          Trusted Worldwide
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2854] tracking-tight">
          Our Global Partners
        </h2>
      </div>

      <div className="flex flex-col gap-6 md:gap-10 relative">
        {/* --- ROW 1: Slides Left --- */}
        <div className="relative w-full overflow-hidden py-3">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex w-max animate-scroll-left hover:[animation-play-state:paused]">
            {[...firstRow, ...firstRow].map((part, i) => {
              const originalIndex = i % firstRow.length;
              return (
                <PartnerCard
                  key={`row1-${part?._id || i}-${i}`}
                  part={part}
                  onClick={() => setViewerIndex(originalIndex)}
                  className="w-[180px] sm:w-[220px] md:w-[240px] shrink-0 mx-2 sm:mx-3"
                />
              );
            })}
          </div>
        </div>

        {/* --- ROW 2: Slides Right --- */}
        {secondRow.length > 0 && (
          <div className="relative w-full overflow-hidden py-3">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="flex w-max animate-scroll-right hover:[animation-play-state:paused]">
              {[...secondRow, ...secondRow].map((part, i) => {
                const originalIndex = half + (i % secondRow.length);
                return (
                  <PartnerCard
                    key={`row2-${part?._id || i}-${i}`}
                    part={part}
                    onClick={() => setViewerIndex(originalIndex)}
                    className="w-[180px] sm:w-[220px] md:w-[240px] shrink-0 mx-2 sm:mx-3"
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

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

export default OurPartner;
