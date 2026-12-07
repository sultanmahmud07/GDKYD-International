"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaLocationDot, FaSquareXTwitter } from "react-icons/fa6";
import { IoLogoTiktok } from "react-icons/io5";
import {
  MdArrowForward,
  MdArrowUpward,
  MdOutlineEmail,
  MdQrCode2,
} from "react-icons/md";
import mainLogo from "../../../../public/assets/logo/main-logo.webp";
import qrCode from "../../../../public/assets/footer-img/qr-code.jpg";
import m1 from "../../../../public/assets/footer-img/peyment-mathod/amex.png";
import m2 from "../../../../public/assets/footer-img/peyment-mathod/paypal.png";
import m3 from "../../../../public/assets/footer-img/peyment-mathod/unionpay.png";
import m4 from "../../../../public/assets/footer-img/peyment-mathod/4.png";
import m5 from "../../../../public/assets/footer-img/peyment-mathod/5.png";
import SafeEmailLink from "../SafeEmailLink";
import { BASEURL } from "../../../../Constant";

const PAYMENT_METHODS = [
  { id: 1, alt: "American Express", src: m1 },
  { id: 2, alt: "PayPal", src: m2 },
  { id: 3, alt: "UnionPay", src: m3 },
  { id: 4, alt: "Mastercard", src: m4 },
  { id: 5, alt: "Visa", src: m5 },
];

const NAVIGATION_LINKS = [
  { label: "About KYD", href: "/about" },
  { label: "Products", href: "/product" },
  { label: "Process", href: "/process" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact Us", href: "/contact" },
];

const QUICK_LINKS = [
  { label: "News & Articles", href: "/news" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "Refund Policy", href: "/privacy-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/guangdongkyd",
    icon: FaFacebookF,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/guangdong-kyd-medical-mask-machinery/",
    icon: FaLinkedinIn,
  },
  {
    name: "X",
    href: "https://x.com/KYD_Precision",
    icon: FaSquareXTwitter,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@kyd_precision_machinery",
    icon: IoLogoTiktok,
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NewFooter = () => {
  const [inputValue, setInputValue] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleSubscribe = async (e) => {
    e?.preventDefault();
    const trimmed = inputValue.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setIsValidEmail(false);
      return;
    }

    setIsValidEmail(true);
    setSubmitting(true);

    try {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;
      const response = await axios.post(
        `${BASEURL}/user/subscribe`,
        { email: trimmed },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...(token ? { Authorization: token } : {}),
          },
        }
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Subscribed successfully!"
        );
        setInputValue("");
      } else {
        toast.error(response?.data?.message || "Unable to subscribe right now.");
      }
    } catch (error) {
      console.error("Subscribe error:", error);
      toast.error("Subscription failed. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      className="bg-[#F8FAFC] border-t border-slate-200/80 text-slate-600 relative mt-12 md:mt-20"
    >
      <div className="main_container pt-12 md:pt-16 pb-8">
        {/* Main 12-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Column 1: Brand, Direct Contact & Socials (4 Cols) */}
          <div
            className="lg:col-span-4 flex flex-col items-start gap-4"
            itemScope
            itemType="https://schema.org/Organization"
          >
            <Link href="/" aria-label="Guangdong KYD Home">
              <Image
                src={mainLogo}
                alt="Guangdong KYD Precision Machinery"
                width={180}
                className="w-24 md:w-28"
              />
            </Link>

            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Call us
              </p>
              <a
                href="tel:+86076987937128"
                itemProp="telephone"
                className="text-lg md:text-xl font-bold text-primary hover:text-secondary transition-colors"
              >
                0769-87937128
              </a>
            </div>

            <div className="space-y-2.5 text-sm text-slate-600">
              <p className="flex items-start gap-2.5 leading-relaxed max-w-sm">
                <FaLocationDot
                  size={15}
                  className="text-primary shrink-0 mt-1"
                />
                <span>
                  No.321 Dongshen Road, Tangxia Town, Dongguan City, Guangdong
                  Province
                </span>
              </p>

              <SafeEmailLink
                className="flex items-center gap-2.5 text-slate-600 hover:text-primary transition-colors"
                itemProp="email"
              >
                <MdOutlineEmail size={17} className="text-primary shrink-0" />
                <SafeEmailLink textOnly={true} className="lowercase text-sm" />
              </SafeEmailLink>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <Link
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow KYD on ${name}`}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200/90 text-slate-500 hover:bg-primary hover:border-primary hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold text-secondary mb-4">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-600 hover:text-primary hover:translate-x-0.5 inline-block transition-all"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold text-secondary mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {QUICK_LINKS.map((item, idx) => (
                <li key={`${item.label}-${idx}`}>
                  <Link
                    href={item.href}
                    className="text-slate-600 hover:text-primary hover:translate-x-0.5 inline-block transition-all"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter & WeChat QR Code (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div>
              <h3 className="text-base font-bold text-secondary mb-2">
                Stay in Touch
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Enter your email address to receive product updates, promotions,
                and industry news.
              </p>

              {/* Pill-Style Newsletter Subscription Bar (Inspired by Reference) */}
              <form
                onSubmit={handleSubscribe}
                className={`flex items-center bg-white rounded-full border p-1 shadow-2xs transition-colors ${
                  isValidEmail
                    ? "border-slate-200 focus-within:border-primary"
                    : "border-red-500"
                }`}
              >
                <input
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (!isValidEmail) setIsValidEmail(true);
                  }}
                  value={inputValue}
                  type="email"
                  required
                  placeholder="Your e-mail address"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-secondary placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 bg-primary hover:bg-secondary disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer shrink-0"
                >
                  <span>{submitting ? "Sending..." : "Subscribe"}</span>
                  <MdArrowForward size={14} />
                </button>
              </form>

              {!isValidEmail && (
                <p className="text-red-500 text-xs mt-1.5 pl-3">
                  Please enter a valid email address.
                </p>
              )}
            </div>

            {/* Framed Official QR Code Card */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 flex items-center gap-4 shadow-2xs max-w-sm">
              <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border border-slate-100 bg-white p-1">
                <Image
                  src={qrCode}
                  alt="Guangdong KYD WeChat QR Code"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-wider mb-1">
                  <MdQrCode2 size={16} />
                  <span>WeChat Official</span>
                </div>
                <p className="text-sm font-bold text-secondary leading-snug">
                  Scan QR Code
                </p>
                <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                  Connect directly with our technical team on WeChat.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Payment Methods & Scroll-to-Top Bar */}
        <div className="border-t border-slate-200/90 mt-10 pt-6 flex flex-col lg:flex-row items-center justify-between gap-5">
          {/* Copyright & ICP */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-500 text-center lg:text-left">
            <p>
              &copy; {currentYear} Guangdong KYD Precision Machinery Co., Ltd. All
              Rights Reserved.
            </p>
            <span className="hidden sm:inline text-slate-300">|</span>
            <a
              className="text-slate-500 hover:text-primary hover:underline transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              href="https://beian.miit.gov.cn"
            >
              粤ICP备2023126606号
            </a>
          </div>

          {/* Payment Icons + Back to Top */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500 mr-1">
                We accept:
              </span>
              <div className="flex items-center gap-1.5">
                {PAYMENT_METHODS.map((method) => (
                  <div
                    key={method.id}
                    className="bg-white border border-slate-200/80 rounded-md px-1.5 py-1 flex items-center justify-center"
                  >
                    <Image
                      src={method.src}
                      alt={method.alt}
                      width={60}
                      className="h-4 sm:h-5 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 rounded-full bg-primary hover:bg-secondary text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer shrink-0"
            >
              <MdArrowUpward size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default NewFooter;
