import Image from "next/image";
import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";
import { MdArrowBack, MdArrowForward, MdPrecisionManufacturing } from "react-icons/md";
import SafeHtmlContent from "./SafeHtmlContent";
import fallbackImg from "../../../../public/assets/no-image.webp";

const ProcessDetails = ({ process, allProcesses = [] }) => {
  const title = process?.title_en || "Manufacturing Process";
  const description = process?.description_en || "";
  const contentHtml = process?.content_en || "";
  const linkedProduct = process?.product;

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
    <div className="bg-[#F8FAFC] pb-14">
      {/* Breadcrumb & Header */}
      <div className="bg-white border-b border-slate-200/80 py-6 md:py-10">
        <div className="main_container">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-slate-500 font-medium mb-4"
          >
            <Link href="/" className="hover:text-[#064a9b] transition-colors">
              Home
            </Link>
            <IoIosArrowForward className="text-slate-400" />
            <Link href="/process" className="hover:text-[#064a9b] transition-colors">
              Process
            </Link>
            <IoIosArrowForward className="text-slate-400" />
            <span className="text-[#064a9b] font-semibold line-clamp-1">
              {title}
            </span>
          </nav>

          <div className="max-w-4xl">
            {process?.displayOrder !== undefined && (
              <span className="inline-block px-3 py-1 bg-[#064a9b]/10 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                Process #{String(process.displayOrder).padStart(2, "0")}
              </span>
            )}
            <h1 className="text-2xl md:text-4xl font-extrabold text-[#252B42] leading-tight">
              {title}
            </h1>
            {description && (
              <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main_container py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Image & Rich Details */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="relative w-full aspect-[16/9] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <Image
                src={process?.image || fallbackImg}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-[#252B42] mb-4 pb-3 border-b border-slate-100">
                Process Overview
              </h2>
              {contentHtml ? (
                <SafeHtmlContent
                  html={contentHtml}
                  className="text-slate-700 text-sm md:text-base leading-relaxed space-y-4 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-[#064a9b] [&_a]:underline"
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
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#064a9b] hover:text-[#0F2854] transition-colors"
              >
                <MdArrowBack size={18} />
                <span>Back to All Processes</span>
              </Link>
            </div>
          </div>

          {/* Right Sidebar: Linked Machine + Other Processes */}
          <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
            {linkedProduct?.title_en && (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#064a9b] mb-3">
                  <MdPrecisionManufacturing size={18} />
                  <span>Recommended Equipment</span>
                </div>
                <h3 className="text-lg font-bold text-[#252B42] leading-snug mb-2">
                  {linkedProduct.title_en}
                </h3>
                {linkedProduct.productId && (
                  <p className="text-xs text-slate-500 mb-4">
                    Model ID: #{linkedProduct.productId}
                  </p>
                )}
                {linkedProduct.slug && (
                  <Link
                    href={`/product/${linkedProduct.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#064a9b] hover:bg-[#0F2854] text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
                  >
                    <span>View Machine Specifications</span>
                    <MdArrowForward size={16} />
                  </Link>
                )}
              </div>
            )}

            {otherProcesses.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
                <h3 className="text-lg font-bold text-[#252B42] mb-4 pb-3 border-b border-slate-100">
                  Other Processes
                </h3>
                <ul className="flex flex-col gap-3">
                  {otherProcesses.map((item) => (
                    <li key={item._id || item.slug}>
                      <Link
                        href={`/process/${item.slug}`}
                        className="group flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 hover:bg-[#064a9b]/5 border border-transparent hover:border-[#064a9b]/20 transition-all"
                      >
                        <span className="text-sm font-semibold text-[#252B42] group-hover:text-[#064a9b] line-clamp-2">
                          {item.title_en}
                        </span>
                        <MdArrowForward className="text-slate-400 group-hover:text-[#064a9b] shrink-0" />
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
