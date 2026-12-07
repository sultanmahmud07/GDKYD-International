import Image from "next/image";
import Link from "next/link";
import { IoIosArrowForward, IoMdTime, IoMdFolderOpen } from "react-icons/io";
import { MdArrowBack } from "react-icons/md";
import FindProducts from "../../../../../components/Shared/FindProducts/FindProducts";
import RelatedImagePortfolio from "../RelatedPortfolioImage/RelataedPortfolioImage";
import fallbackImg from "../../../../../../public/assets/no-image.webp";

const ImagePortfolioDetails = ({ data, slug }) => {
  const title = data?.name_en || "KYD Portfolio Project";

  return (
    <div className="bg-white">
      {/* Breadcrumb Header */}
      <div className="bg-[#F8FAFC] border-b border-slate-200/80 py-5 md:py-7">
        <div className="main_container px-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-slate-500 font-medium mb-2.5"
          >
            <Link href="/" className="hover:text-[#0F766E] transition-colors">
              Home
            </Link>
            <IoIosArrowForward className="text-slate-400" />
            <Link
              href="/portfolio"
              className="hover:text-[#0F766E] transition-colors capitalize"
            >
              Portfolio
            </Link>
            <IoIosArrowForward className="text-slate-400" />
            <span className="text-[#0F766E] font-semibold line-clamp-1">
              {title}
            </span>
          </nav>

          <h1 className="text-2xl md:text-3xl font-bold text-[#0F2854] leading-tight">
            {title}
          </h1>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="main_container px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12">
          {/* Left Column (8/12) */}
          <div className="lg:col-span-8">
            <div className="relative w-full aspect-video bg-[#F4F7FA] rounded-2xl overflow-hidden border border-slate-200/80 mb-8">
              <Image
                src={data?.image || fallbackImg}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center gap-6 border-b border-slate-200/80 pb-4 mb-6">
              {data?.createdAt && (
                <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                  <IoMdTime className="text-[#0F766E] text-lg" />
                  <span>{new Date(data.createdAt).toLocaleDateString()}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                <IoMdFolderOpen className="text-[#0F766E] text-lg" />
                <span>Case Study</span>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-[#0F2854] mb-3">
                Project Overview
              </h2>
              <p className="whitespace-pre-line text-sm md:text-base leading-relaxed text-slate-600">
                {data?.description_en}
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#0F2854] transition-colors"
            >
              <MdArrowBack size={18} />
              <span>Back to Portfolio</span>
            </Link>
          </div>

          {/* Right Sidebar (4/12) */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <RelatedImagePortfolio slug={slug} />
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-slate-200/80 mt-6">
        <FindProducts />
      </div>
    </div>
  );
};

export default ImagePortfolioDetails;
