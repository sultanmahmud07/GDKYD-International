"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MdZoomIn, MdClose, MdArrowBack, MdArrowForward } from "react-icons/md";
import { FaAward } from "react-icons/fa";
import fallbackImg from "../../../../../public/assets/no-image.webp";

const HonorContent = ({ title, honors = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);

  const list = Array.isArray(honors) ? honors : [];
  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = list.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(list.length / itemsPerPage);

  if (list.length === 0) {
    return null;
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    const element = document.getElementById("honor-grid");
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="main_container">
        {/* Section Header */}
        <div className="mb-8 md:mb-10">
          <span className="inline-block px-3.5 py-1 bg-[#0F766E]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Certifications &amp; Recognition
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F2854]">
            {title || "Our Honors"}
          </h2>
          <div className="h-1 w-16 bg-[#0F766E] rounded-full mt-3" />
        </div>

        {/* Grid */}
        <div id="honor-grid" className="min-h-[380px]">
          <motion.div
            key={currentPage}
            className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {currentItems.map((item, i) => (
              <motion.div
                layoutId={`honor-${indexOfFirstItem + i}`}
                key={item?._id || i}
                variants={cardVariants}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#0F766E]/40 hover:shadow-[0_14px_35px_rgba(15,40,84,0.08)] hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image Area */}
                <div className="relative aspect-[4/3] bg-[#F8FAFC] overflow-hidden border-b border-slate-100">
                  <Image
                    src={item?.image || fallbackImg}
                    alt={item?.name_en || "KYD Honor Certificate"}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0F766E]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-[#0F766E] shadow-md">
                      <MdZoomIn size={22} />
                    </div>
                  </div>
                </div>

                {/* Text Area */}
                <div className="p-4 pt-5 text-center relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center text-[#D99B26] border border-slate-200/80">
                    <FaAward size={14} />
                  </div>

                  <h3 className="mt-1.5 text-[#0F2854] font-semibold text-sm md:text-base capitalize leading-tight line-clamp-2 group-hover:text-[#0F766E] transition-colors">
                    {item?.name_en}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous honors page"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#0F2854] hover:border-[#0F766E] hover:text-[#0F766E] disabled:opacity-30 disabled:hover:border-slate-200 transition-all cursor-pointer"
            >
              <MdArrowBack />
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                type="button"
                key={i}
                className={`w-10 h-10 rounded-full text-sm font-bold transition-all duration-300 cursor-pointer ${
                  currentPage === i + 1
                    ? "bg-[#0F766E] text-white shadow-md scale-105"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E]"
                }`}
                onClick={() => handlePageChange(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next honors page"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#0F2854] hover:border-[#0F766E] hover:text-[#0F766E] disabled:opacity-30 disabled:hover:border-slate-200 transition-all cursor-pointer"
            >
              <MdArrowForward />
            </button>
          </div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2854]/90 backdrop-blur-sm p-4"
              onClick={() => setSelectedItem(null)}
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors z-50 cursor-pointer"
              >
                <MdClose size={28} />
              </button>

              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                className="relative bg-white rounded-2xl overflow-hidden max-w-4xl max-h-[90vh] w-full flex flex-col border border-slate-200"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full flex-grow h-[68vh] md:h-[76vh] bg-[#F8FAFC]">
                  <Image
                    src={selectedItem?.image || fallbackImg}
                    alt={selectedItem?.name_en || "Honor Full View"}
                    fill
                    sizes="(max-width: 1024px) 90vw, 800px"
                    className="object-contain p-4"
                  />
                </div>
                <div className="bg-white p-5 text-center border-t border-slate-100">
                  <div className="flex items-center justify-center gap-2 text-[#0F766E] mb-1">
                    <FaAward className="text-[#D99B26]" />
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Honor &amp; Award
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-[#0F2854]">
                    {selectedItem?.name_en}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default HonorContent;
