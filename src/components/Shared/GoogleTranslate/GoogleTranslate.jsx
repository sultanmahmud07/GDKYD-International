"use client";

import { useEffect, useState, useRef } from "react";
import Script from "next/script";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";
import { MdCheck } from "react-icons/md";
import Cookies from "js-cookie";

const CHINA_SITE_URL = "https://gdkyd.com.cn";

const languages = [
  { code: "en", short: "EN", name: "English", flag: "/assets/flags/1.png" },
  { code: "zh-CN", short: "中文", name: "Chinese", flag: "/assets/flags/2.png" },
  { code: "es", short: "ES", name: "Spanish", flag: "/assets/flags/3.png" },
  { code: "fr", short: "FR", name: "French", flag: "/assets/flags/4.png" },
  { code: "de", short: "DE", name: "German", flag: "/assets/flags/5.png" },
  { code: "ja", short: "JP", name: "Japanese", flag: "/assets/flags/6.png" },
];

const GoogleTranslate = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");
  const dropdownRef = useRef(null);

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: languages.map((l) => l.code).join(","),
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const googtrans = Cookies.get("googtrans");
      if (googtrans) {
        const parts = googtrans.split("/");
        const langCode = parts[parts.length - 1];
        if (langCode) {
          const matched = languages.find((l) => l.code === langCode);
          if (matched) {
            setSelectedLang(matched.code);
          }
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const lang = urlParams.get("lang");
    if (lang) {
      const matched = languages.find(
        (l) => l.code === lang || l.code.split("-")[0] === lang
      );
      if (matched) {
        if (matched.code === "zh-CN") {
          window.location.assign(CHINA_SITE_URL);
          return;
        }
        const interval = setInterval(() => {
          const select = document.querySelector(".goog-te-combo");
          if (select) {
            clearInterval(interval);
            setSelectedLang(matched.code);
            select.value = matched.code;
            select.dispatchEvent(new Event("change"));
          }
        }, 100);
        setTimeout(() => clearInterval(interval), 5000);
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLangChange = (langCode) => {
    setIsOpen(false);

    if (langCode === "zh-CN") {
      window.location.assign(CHINA_SITE_URL);
      return;
    }

    setSelectedLang(langCode);

    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event("change"));
    }
  };

  const currentLang =
    languages.find((l) => l.code === selectedLang) || languages[0];

  return (
    <div className="relative w-full lg:w-auto text-left z-50" ref={dropdownRef}>
      <div id="google_translate_element" className="hidden" />
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Select language"
        className="flex items-center justify-between w-full lg:w-auto gap-2 bg-slate-100/90 hover:bg-slate-200/70 text-secondary px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold border border-slate-200/80 hover:border-primary/40 transition-all cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <Image
            src={currentLang.flag}
            alt={currentLang.name}
            width={22}
            height={22}
            className="w-5 h-5 rounded-full object-cover ring-1 ring-slate-200 shrink-0"
          />
          <span className="lg:hidden xl:inline text-[13px] font-semibold text-secondary">
            {currentLang.name}
          </span>
          <span className="hidden lg:inline xl:hidden text-xs font-bold text-secondary">
            {currentLang.short}
          </span>
        </div>
        <IoIosArrowDown
          size={14}
          className={`text-slate-500 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      {/* Dropdown (opens UPWARDS on mobile drawer, downwards on desktop) */}
      {isOpen && (
        <div className="absolute bottom-full mb-2 left-0 right-0 w-full lg:bottom-auto lg:top-full lg:mt-2 lg:mb-0 lg:left-auto lg:right-0 lg:w-52 bg-white border border-slate-200/90 rounded-xl shadow-[0_14px_35px_rgba(15,40,84,0.12)] p-1.5 z-50">
          <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Language
          </p>
          <div className="flex flex-col gap-0.5">
            {languages.map((lang) => {
              const isSelected = selectedLang === lang.code;
              return (
                <button
                  type="button"
                  key={lang.code}
                  onClick={() => handleLangChange(lang.code)}
                  className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-secondary hover:bg-slate-50 font-medium"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Image
                      src={lang.flag}
                      alt={lang.name}
                      width={22}
                      height={22}
                      className="w-5 h-5 rounded-full object-cover ring-1 ring-slate-200 shrink-0"
                    />
                    <span>{lang.name}</span>
                  </span>
                  {isSelected ? (
                    <MdCheck size={16} className="text-primary shrink-0" />
                  ) : (
                    <span className="text-[11px] font-semibold text-slate-400">
                      {lang.short}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleTranslate;
