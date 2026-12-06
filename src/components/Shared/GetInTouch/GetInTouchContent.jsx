"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import ContactForm from "../../../components/Shared/ContactFrom/ContactFrom";

const subscribeNoop = () => () => { };
const getClientEmail = () => "kyd" + "@" + "kuaiyuda.com";
const getServerEmail = () => "";

const GetInTouchContent = ({ translations, formLabels }) => {
  const email = React.useSyncExternalStore(
    subscribeNoop,
    getClientEmail,
    getServerEmail
  );

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    translations.address
  )}`;

  return (
    <section className="py-8 md:py-20 w-full md:px-20">
      <div className="main_container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Side: Simplified Contact Info */}
          <div className="lg:col-span-6">
            <span className="block text-sm font-medium text-slate-500 mb-2">
              {translations.eyebrow || "Contact With Us"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2854] leading-tight mb-3">
              {translations.title}
            </h2>
            {translations.description && (
              <p className="text-slate-500 text-sm md:text-base mb-8 leading-relaxed">
                {translations.description}{" "}
                <span className="font-semibold text-[#064a9b]">KYD</span>.
              </p>
            )}

            <div className="divide-y divide-slate-200/80">
              <InfoItem
                icon={<FaPhoneAlt size={16} />}
                label={translations.callLabel}
                value={translations.phoneValue}
                href="tel:+8613902617335"
              />
              <InfoItem
                icon={<MdOutlineMailOutline size={19} />}
                label={translations.mailLabel}
                value={email || "..."}
                href={email ? `mailto:${email}` : undefined}
              />
              <InfoItem
                icon={<FaWhatsapp size={18} />}
                label={translations.wpLabel}
                value={translations.phoneValue}
                href="https://wa.me/8613902617335"
              />
              <InfoItem
                icon={<FaMapMarkerAlt size={17} />}
                label={translations.addressLabel || "VISIT OFFICE"}
                value={translations.address}
                href={mapsUrl}
              />
            </div>
          </div>

          {/* Right Side: Unchanged ContactForm Layout */}
          <div className="lg:col-span-6">
            <h3 className="text-2xl font-bold text-[#252B42] mb-6">
              Send us a Message
            </h3>
            <ContactForm
              name={formLabels.name}
              phone={formLabels.phone}
              email={formLabels.email}
              product={formLabels.product}
              note={formLabels.note}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const InfoItem = ({ icon, label, value, href }) => {
  const isExternal = href?.startsWith("http");
  const content = (
    <>
      <div className="w-12 h-12 rounded-full bg-[#F4F6F9] text-[#064a9b] group-hover:bg-[#064a9b] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
          {label}
        </p>
        <p className="text-sm sm:text-base font-bold text-[#0F2854] group-hover:text-[#064a9b] transition-colors break-words">
          {value}
        </p>
      </div>
    </>
  );

  return href ? (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 py-4 first:pt-0 last:pb-0 transition-colors"
    >
      {content}
    </a>
  ) : (
    <div className="group flex items-center gap-4 py-4 first:pt-0 last:pb-0">
      {content}
    </div>
  );
};

export default GetInTouchContent;
