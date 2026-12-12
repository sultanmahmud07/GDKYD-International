"use client";
import Image from "next/image";
import Link from "next/link";
import fallbackImg from "../../../../../public/assets/no-image.webp";

const CategoryCard = ({ part }) => {
  const title = part?.name_en || "Unnamed Category";
  const imageSrc = part?.image || fallbackImg;
  const productCount = Array.isArray(part?.products) ? part.products.length : 0;
  const href = part?.slug ? `/category/${part.slug}` : "/product";

  return (
    <div className="px-2 sm:px-2.5 py-2 sm:py-2.5">
      <Link
        href={href}
        className="group flex items-stretch bg-[#F7F8FA] hover:bg-white border border-slate-100 hover:border-[#064a9b]/30 rounded-md shadow-2xs hover:shadow-md transition-all duration-300 h-[148px] sm:h-[164px] lg:h-[176px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064a9b]"
      >
        {/* Left Image Area */}
        <div className="w-[42%] sm:w-[44%] shrink-0 p-3 sm:p-4 lg:p-5 flex items-center justify-center relative border-r border-slate-200/80">
          <div className="relative w-full h-full">
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(max-width: 640px) 130px, 180px"
              className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Right Text & CTA Area */}
        <div className="w-[58%] sm:w-[56%] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-center items-start min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#064a9b] mb-1">
            {productCount > 0 ? `${productCount}+ PRODUCT` : "MACHINERY LINE"}
          </span>

          <h3 className="text-sm sm:text-base lg:text-[17px] font-bold text-[#252B42] group-hover:text-[#064a9b] leading-snug line-clamp-2 mb-3 sm:mb-3.5 transition-colors">
            {title}
          </h3>

          <span className="inline-block bg-white border border-slate-200 group-hover:bg-[#064a9b] group-hover:border-[#064a9b] group-hover:text-white text-[#064a9b] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200">
            VIEW MACHINES
          </span>
        </div>
      </Link>
    </div>
  );
};

export default CategoryCard;
