import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";
import {
  MdArrowBack,
  MdArrowForward,
  MdPrecisionManufacturing,
} from "react-icons/md";
import SafeHtmlContent from "./SafeHtmlContent";
import ProcessImageGallery from "./ProcessImageGallery";

const ProcessDetails = ({ process, allProcesses = [] }) => {
  const title = process?.title_en || "Manufacturing Process";
  const description = process?.description_en || "";
  const contentHtml = process?.content_en || "";
  const linkedProduct = process?.product;

  const galleryImages = Array.from(
    new Set(
      [
        process?.image,
        ...(Array.isArray(process?.images) ? process.images : []),
      ].filter(Boolean)
    )
  );

  const otherProcesses = (Array.isArray(allProcesses) ? allProcesses : [])
    .filter(
      (item) =>
        item?._id !== process?._id &&
        item?.slug &&
        (!item?.status || item.status === "active")
    )
    .sort(
      (a, b) =>
        Number(a?.displayOrder ?? Number.MAX_SAFE_INTEGER) -
        Number(b?.displayOrder ?? Number.MAX_SAFE_INTEGER)
    );

  return (
    <div className="bg-white pb-16">
      {/* Breadcrumb (No Shadow) */}
      <div className="border-b border-slate-200/80 py-4 md:py-5">
        <div className="main_container">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-slate-500 font-medium"
          >
            <Link href="/" className="hover:text-[#0F766E] transition-colors">
              Home
            </Link>
            <IoIosArrowForward className="text-slate-400" />
            <Link
              href="/process"
              className="hover:text-[#0F766E] transition-colors"
            >
              Process
            </Link>
            <IoIosArrowForward className="text-slate-400" />
            <span className="text-[#0F766E] font-semibold line-clamp-1">
              {title}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Content (Clean Flat Sections, No Shadow Boxes) */}
      <div className="main_container py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Multi-Image Gallery & Rich Details */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <ProcessImageGallery images={galleryImages} title={title} />

            <div className="max-w-4xl">
              {process?.displayOrder !== undefined && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                  Process #{String(process.displayOrder).padStart(2, "0")}
                </span>
              )}
              <h1 className="text-2xl md:text-4xl font-bold text-[#0F2854] leading-tight">
                {title}
              </h1>
              {description && (
                <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
                  {description}
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-slate-200/80">
              <h2 className="text-xl md:text-2xl font-bold text-[#0F2854] mb-4">
                Process Overview
              </h2>
              {contentHtml ? (
                <SafeHtmlContent
                  html={contentHtml}
                  className="text-slate-700 text-sm md:text-base leading-relaxed space-y-4 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-[#0F766E] [&_a]:underline"
                />
              ) : (
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {description}
                </p>
              )}
            </div>

            <div>
              <Link
                href="/process"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#0F2854] transition-colors"
              >
                <MdArrowBack size={18} />
                <span>Back to All Processes</span>
              </Link>
            </div>
          </div>

          {/* Right Sidebar: Flat Bordered Sections (No Shadows) */}
          <aside className="lg:col-span-4 flex flex-col gap-8 lg:sticky lg:top-28">
            {linkedProduct?.title_en && (
              <div className="bg-[#F8FAFC] border border-slate-200/80 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-3">
                  <MdPrecisionManufacturing size={18} />
                  <span>Recommended Equipment</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F2854] leading-snug mb-2">
                  {linkedProduct.title_en}
                </h3>
                {linkedProduct.productId && (
                  <p className="text-xs text-slate-500 mb-5">
                    Model ID: #{linkedProduct.productId}
                  </p>
                )}
                {linkedProduct.slug && (
                  <Link
                    href={`/product/${linkedProduct.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#0F766E] hover:bg-[#0F2854] text-white text-sm font-semibold px-5 py-3 transition-colors"
                  >
                    <span>View Machine Specifications</span>
                    <MdArrowForward size={16} />
                  </Link>
                )}
              </div>
            )}

            {otherProcesses.length > 0 && (
              <div className="border-t border-slate-200/80 pt-6">
                <h3 className="text-lg font-bold text-[#0F2854] mb-4">
                  Other Processes
                </h3>
                <ul className="divide-y divide-slate-200/80">
                  {otherProcesses.map((item) => (
                    <li key={item._id || item.slug}>
                      <Link
                        href={`/process/${item.slug}`}
                        className="group flex items-center justify-between gap-3 py-3.5 text-sm font-semibold text-[#0F2854] hover:text-[#0F766E] transition-colors"
                      >
                        <span className="line-clamp-2">{item.title_en}</span>
                        <MdArrowForward className="text-slate-400 group-hover:text-[#0F766E] shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ProcessDetails;
