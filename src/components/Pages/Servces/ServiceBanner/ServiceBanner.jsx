import Image from "next/image";
import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";
import {
  MdArrowForward,
  MdHome,
  MdOutlineRequestQuote,
  MdPrecisionManufacturing,
} from "react-icons/md";
import fallbackImg from "../../../../../public/assets/home-img/factory-bg.jpg";

function resolveBannerImage(bannerBg) {
  if (typeof bannerBg !== "string") return fallbackImg;
  const trimmed = bannerBg.trim();
  if (!trimmed || trimmed === "undefined" || trimmed === "null") {
    return fallbackImg;
  }
  return trimmed.replace(/ /g, "%20");
}

const ServiceBanner = ({ bannerBg, title, link = "/product", des }) => {
  const imageSrc = resolveBannerImage(bannerBg);
  const rawLink = typeof link === "string" ? link.trim() : "";
  const normalizedHref = rawLink
    ? rawLink.startsWith("/")
      ? rawLink
      : `/${rawLink}`
    : "/product";
  const breadcrumbLabel =
    rawLink.replace(/^\/+/, "") || "Product";

  return (
    <section aria-label={title || "Machinery Solutions Banner"}>
      {/* Hero Visual Band */}
      <div className="relative w-full min-h-[320px] sm:min-h-[380px] md:min-h-[430px] overflow-hidden bg-secondary flex items-center">
        <Image
          src={imageSrc}
          alt={title || "KYD Machinery"}
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />

        {/* Directional Navy Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F2854]/92 via-[#0F2854]/72 to-[#064a9b]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F2854]/60 via-transparent to-transparent"
        />

        {/* Foreground Content */}
        <div className="main_container relative z-10 py-10 md:py-14">
          <div className="max-w-2xl flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
              <MdPrecisionManufacturing
                size={15}
                className="text-[#86BCFC] shrink-0"
              />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#86BCFC]">
                Industrial &amp; Medical Equipment
              </span>
            </div>

            {title && (
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight border-l-4 border-[#86BCFC] pl-4">
                {title}
              </h1>
            )}

            {des && (
              <p className="text-sm sm:text-base text-slate-100/95 leading-relaxed max-w-xl font-normal">
                {des}
              </p>
            )}

            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 bg-primary hover:bg-[#1976D3] text-white text-sm sm:text-base font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-[0_10px_28px_rgba(6,74,155,0.45)] transition-all duration-300"
              >
                <MdOutlineRequestQuote
                  size={18}
                  className="text-[#86BCFC] shrink-0"
                />
                <span>Get an Instant Quote</span>
                <MdArrowForward
                  size={17}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Breadcrumb & Section Bar */}
      <div className="bg-[#F1F5F9] border-b border-slate-200/80 py-3.5 md:py-4">
        <div className="main_container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-primary transition-colors"
            >
              <MdHome size={16} className="text-primary" />
              <span>Home</span>
            </Link>
            <IoIosArrowForward className="text-slate-400" size={14} />
            <Link
              href={normalizedHref}
              className="capitalize font-semibold text-primary hover:text-secondary transition-colors"
            >
              {breadcrumbLabel}
            </Link>
          </nav>

          {title && (
            <h2 className="text-base md:text-lg font-bold uppercase tracking-wide text-secondary">
              {title}
            </h2>
          )}
        </div>
      </div>
    </section>
  );
};

export default ServiceBanner;
