"use client";

import { useState } from "react";
import Image from "next/image";
import { PhotoSlider } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { MdZoomIn } from "react-icons/md";
import fallbackImg from "../../../../public/assets/no-image.webp";

const ProcessImageGallery = ({ images = [], title = "Manufacturing Process" }) => {
  const validImages = images.filter(Boolean);
  const gallery = validImages.length > 0 ? validImages : [fallbackImg];

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);

  const safeIndex = activeIndex < gallery.length ? activeIndex : 0;
  const activeSrc = gallery[safeIndex];

  const lightboxImages = validImages.map((src, i) => ({
    key: `${src}-${i}`,
    src,
  }));

  return (
    <div>
      {/* Main Featured Image with Offset Accent Bar */}
      <div className="relative pl-3 sm:pl-4">
        <span
          aria-hidden="true"
          className="absolute left-0 top-5 bottom-5 w-3 sm:w-4 bg-[#0F766E]"
        />
        <div className="relative w-full aspect-[16/10] bg-[#F4F6F9] overflow-hidden group">
          <Image
            src={activeSrc}
            alt={`${title} - view ${safeIndex + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
            priority
          />
          {validImages.length > 0 && (
            <button
              type="button"
              onClick={() => setViewerVisible(true)}
              aria-label={`Zoom image ${safeIndex + 1} of ${title}`}
              className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-[#0F766E] text-[#0F2854] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <MdZoomIn size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Multi-Image Thumbnails */}
      {gallery.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2.5 mt-3 pl-3 sm:pl-4">
          {gallery.map((imgSrc, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={`${typeof imgSrc === "string" ? imgSrc : "fallback"}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select image ${idx + 1}`}
                aria-current={isSelected ? "true" : undefined}
                className={`relative aspect-[4/3] bg-[#F4F6F9] overflow-hidden border-2 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#0F766E] opacity-100"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgSrc}
                  alt={`${title} thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {lightboxImages.length > 0 && (
        <PhotoSlider
          images={lightboxImages}
          visible={viewerVisible}
          onClose={() => setViewerVisible(false)}
          index={safeIndex}
          onIndexChange={setActiveIndex}
        />
      )}
    </div>
  );
};

export default ProcessImageGallery;
