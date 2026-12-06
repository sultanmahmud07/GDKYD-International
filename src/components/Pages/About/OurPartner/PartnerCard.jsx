"use client";

import Image from "next/image";
import { MdZoomIn } from "react-icons/md";
import fallbackImg from "../../../../../public/assets/no-image.webp";

const PartnerCard = ({ part, partner, onClick, className = "w-full" }) => {
  const item = part || partner;
  const name = item?.name_en || "Global Partner";
  const imageSrc = item?.image || fallbackImg;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View larger logo for ${name}`}
      className={`group bg-white rounded-xl border border-slate-100 hover:border-[#064a9b]/30 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_36px_rgba(6,74,155,0.12)] hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 lg:p-6 flex flex-col items-center text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b] ${className}`}
    >
      {/* Circular Logo Frame */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-[#F4F6F9] border border-slate-100 ring-4 ring-white shadow-inner flex items-center justify-center mb-4 sm:mb-5 overflow-hidden group-hover:ring-[#064a9b]/15 transition-all">
        <Image
          src={imageSrc}
          alt={name}
          fill
          sizes="(max-width: 640px) 96px, 128px"
          className="object-contain p-4 sm:p-5 transition-transform duration-300 group-hover:scale-105"
        />
        {onClick && (
          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#064a9b] text-white flex items-center justify-center shadow-sm opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
          >
            <MdZoomIn size={15} />
          </span>
        )}
      </div>

      {/* Label & API Name */}
      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#0F766E] mb-1">
        Global Partner
      </span>
      <h3 className="text-sm sm:text-base lg:text-lg font-bold text-[#252B42] group-hover:text-[#064a9b] transition-colors line-clamp-1 w-full">
        {name}
      </h3>
    </button>
  );
};

export default PartnerCard;
