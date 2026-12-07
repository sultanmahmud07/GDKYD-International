"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MdArrowOutward, MdPrecisionManufacturing } from "react-icons/md";
import fallbackImg from "../../../../../public/assets/no-image.webp";

const PortfolioGrid = ({ items = [] }) => {
  const list = Array.isArray(items) ? items : [];

  if (list.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500 border border-slate-200/80 rounded-2xl bg-[#F8FAFC]">
        No portfolio projects available at the moment.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {list.map((portfolio, i) => (
        <TechCard
          key={portfolio?._id || portfolio?.slug || i}
          portfolio={portfolio}
          index={i}
        />
      ))}
    </div>
  );
};

const TechCard = ({ portfolio, index }) => {
  const name = portfolio?.name_en || "KYD Machinery Project";
  const description = portfolio?.description_en || "";
  const isTeal = index % 2 === 0;
  const accentText = isTeal ? "text-[#0F766E]" : "text-[#064a9b]";
  const accentBar = isTeal ? "bg-[#0F766E]" : "bg-[#064a9b]";
  const accentBorder = isTeal
    ? "border-[#0F766E]"
    : "border-[#064a9b]";
  const hoverCtaBg = isTeal
    ? "group-hover:bg-[#0F766E] group-hover:border-[#0F766E]"
    : "group-hover:bg-[#064a9b] group-hover:border-[#064a9b]";
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.07, 0.35), duration: 0.45 }}
      className="h-full"
    >
      <Link
        href={`/portfolio/${portfolio?.slug}`}
        className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#0F766E]/40 hover:shadow-[0_14px_35px_rgba(15,40,84,0.08)] transition-all duration-300"
      >
        {/* Top Accent Strip */}
        <div className={`h-1 w-full ${accentBar} opacity-85`} />

        {/* Image Area */}
        <div className="relative h-[250px] sm:h-[270px] w-full overflow-hidden bg-[#F4F7FA]">
          <Image
            src={portfolio?.image || fallbackImg}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2854]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Animated Precision Focus Brackets */}
          <span
            className={`absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 ${accentBorder} opacity-0 -translate-x-1.5 -translate-y-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300`}
          />
          <span
            className={`absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 ${accentBorder} opacity-0 translate-x-1.5 -translate-y-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300`}
          />
          <span
            className={`absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 ${accentBorder} opacity-0 -translate-x-1.5 translate-y-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300`}
          />
          <span
            className={`absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 ${accentBorder} opacity-0 translate-x-1.5 translate-y-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300`}
          />

          {/* Top Left Index Badge */}
          <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-slate-200/80 text-[#0F2854] group-hover:opacity-0 transition-opacity">
            <span className={`w-1.5 h-1.5 rounded-full ${accentBar}`} />
            <span>Project #{stepNumber}</span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2.5">
            <MdPrecisionManufacturing className={accentText} size={16} />
            <span className={accentText}>KYD Series</span>
          </div>

          <h2 className="text-lg md:text-xl font-bold text-[#0F2854] leading-snug line-clamp-2 group-hover:text-[#0F766E] transition-colors mb-2.5">
            {name}
          </h2>

          {description && (
            <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-5">
              {description}
            </p>
          )}

          {/* Footer Action Row */}
          <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${accentText}`}>
              View Case Study
            </span>
            <span
              className={`w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 ${hoverCtaBg} group-hover:text-white transition-all duration-300`}
            >
              <MdArrowOutward
                size={17}
                className="group-hover:rotate-45 transition-transform duration-300"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PortfolioGrid;
