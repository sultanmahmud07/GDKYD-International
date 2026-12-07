"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MdArrowForward } from "react-icons/md";

const WhyChooseUsContent = ({ eyebrow = "Our Strengths", title, buttonText, features = [] }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <div className="main_container">
      {/* Centered Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto mb-10 md:mb-12"
      >
        <span className="inline-block text-xs md:text-sm font-semibold text-[#0F766E] mb-2 tracking-wide">
          {eyebrow}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2854] tracking-tight">
          {title}
        </h2>
      </motion.div>

      {/* 3x2 Feature Cards Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {features.map((item, i) => (
          <motion.article
            key={item.id ?? i}
            variants={itemVariants}
            className="group bg-white rounded-lg p-7 md:p-8 border border-slate-100 border-b-[3px] border-b-transparent hover:border-b-[#064a9b] shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_34px_rgba(6,74,155,0.10)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
          >
            {/* Horizontal Icon + Title */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-[#F4F7FA] group-hover:bg-[#064a9b]/10 p-2.5 flex items-center justify-center shrink-0 transition-colors duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={56}
                  height={56}
                  className="w-9 h-9 object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg md:text-xl text-[#0F2854] group-hover:text-[#064a9b] leading-snug transition-colors">
                {item.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed">
              {item.description}
            </p>
          </motion.article>
        ))}
      </motion.div>

      {/* CTA Button */}
      {buttonText && (
        <motion.div
          className="text-center mt-10 md:mt-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Link
            href="/product"
            className="inline-flex items-center gap-2 font-semibold bg-[#064a9b] hover:bg-[#0F2854] py-3 px-8 rounded-lg text-sm text-white shadow-sm hover:shadow-md transition-all duration-300"
          >
            <span>{buttonText}</span>
            <MdArrowForward size={18} />
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default WhyChooseUsContent;
