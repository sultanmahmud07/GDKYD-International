"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MdOutlineCategory,
  MdOutlineRequestQuote,
  MdOutlineVisibility,
} from "react-icons/md";
import { motion } from "framer-motion";
import SendQuoteModal from "../../Products/SendQuoteModal";
import fallbackImg from "../../../../../public/assets/no-image.webp";

const ProductCard = ({ product, index = 0 }) => {
  const [showModal, setShowModal] = useState(false);

  const title = product?.title_en || "KYD Machinery";
  const categoryTitle = product?.category?.title_en || "Industrial Machinery";
  const categorySlug = product?.category?.slug;
  const speed = product?.configurations?.["Production Speed"];
  const control = product?.configurations?.["Control System"];
  const badgeText = speed || (control ? `${control} Control` : null);

  const mainImage = product?.images?.[0] || fallbackImg;
  const hoverImage = product?.images?.[1] || mainImage;

  const link = `/product/${product?.slug || product?._id}`;
  const categoryLink = categorySlug ? `/category/${categorySlug}` : "/product";

  return (
    <motion.article
      className="group flex flex-col h-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: Math.min(index, 7) * 0.06,
        ease: "easeOut",
      }}
    >
      {/* Image Box */}
      <div className="relative aspect-square bg-[#F5F7FA] rounded overflow-hidden border border-slate-100 group-hover:border-[#064a9b]/25 transition-colors duration-300">
        {badgeText && (
          <span className="absolute top-3 right-3 z-10 bg-[#0F766E] text-white px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold shadow-xs max-w-[72%]">
            <span className="block truncate">{badgeText}</span>
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-0 w-0 h-0 border-t-[6px] border-t-[#0F766E] border-r-[6px] border-r-transparent"
            />
          </span>
        )}

        <Link
          href={link}
          aria-label={title}
          className="relative block w-full h-full"
        >
          <Image
            src={mainImage}
            alt={title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0"
          />
          <Image
            src={hoverImage}
            alt={title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain mix-blend-multiply absolute inset-0 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
          />
        </Link>

        {/* Floating Quick-Action Bar */}
        <div className="absolute bottom-3 rounded left-1/2 -translate-x-1/2 z-20 flex items-center bg-white  shadow border border-slate-100 divide-x divide-slate-200 transition-all duration-300 lg:opacity-0 lg:translate-y-3 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-focus-within:opacity-100 lg:group-focus-within:translate-y-0">
          <Link
            href={link}
            title="View Details"
            aria-label={`View details for ${title}`}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#0F2854] hover:text-white hover:bg-[#064a9b] transition-colors rounded-l-md"
          >
            <MdOutlineVisibility size={18} />
          </Link>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            title="Get a Quote"
            aria-label={`Get a quote for ${title}`}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#0F2854] hover:text-white hover:bg-[#0F766E] transition-colors cursor-pointer"
          >
            <MdOutlineRequestQuote size={18} />
          </button>
          <Link
            href={categoryLink}
            title={categoryTitle}
            aria-label={`Browse ${categoryTitle}`}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#0F2854] hover:text-white hover:bg-[#064a9b] transition-colors rounded-r-md"
          >
            <MdOutlineCategory size={18} />
          </Link>
        </div>
      </div>

      {/* Product Info (Title + Category, no price) */}
      <div className="pt-3.5 pb-1 flex flex-col gap-1 flex-grow">
        <Link href={link}>
          <h3 className="text-sm sm:text-base font-bold text-[#252B42] leading-snug line-clamp-2 group-hover:text-[#064a9b] transition-colors">
            {title}
          </h3>
        </Link>

        <div className="mt-auto pt-1">
          <Link
            href={categoryLink}
            className="text-xs sm:text-sm font-medium text-[#064a9b] hover:text-[#0F2854] hover:underline transition-colors truncate block"
          >
            {categoryTitle}
          </Link>
        </div>
      </div>

      {showModal && (
        <SendQuoteModal product={product} onClose={() => setShowModal(false)} />
      )}
    </motion.article>
  );
};

export default ProductCard;
