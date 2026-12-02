import Image from "next/image";
import Link from "next/link";
import { MdArrowForward, MdPrecisionManufacturing } from "react-icons/md";
import fallbackImg from "../../../../public/assets/no-image.webp";

const ProductProcesses = ({ processes = [] }) => {
  const activeProcesses = (Array.isArray(processes) ? processes : [])
    .filter((item) => !item?.status || item.status === "active")
    .sort(
      (a, b) =>
        Number(a?.displayOrder ?? Number.MAX_SAFE_INTEGER) -
        Number(b?.displayOrder ?? Number.MAX_SAFE_INTEGER)
    );

  return (
    <section className="py-10 md:py-16 bg-[#F8FAFC]">
      <div className="main_container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Manufacturing Solutions
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#252B42] leading-tight">
            Product Manufacturing Processes
          </h1>
          <p className="text-slate-600 text-sm md:text-base mt-3 leading-relaxed">
            Explore how KYD engineers high-speed automated lines for medical,
            cosmetic, nonwoven, and industrial packaging production.
          </p>
        </div>

        {activeProcesses.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
            No manufacturing processes available at the moment.
          </div>
        ) : (
          <div className="flex flex-col gap-8 md:gap-10">
            {activeProcesses.map((process, index) => {
              const stepNumber = String(index + 1).padStart(2, "0");
              const isReversed = index % 2 === 1;
              const title = process?.title_en || "Manufacturing Process";
              const description = process?.description_en || "";
              const slug = process?.slug;
              const linkedProduct = process?.product;

              return (
                <article
                  key={process?._id || slug || index}
                  className={`group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col ${
                    isReversed ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Image */}
                  <div className="w-full md:w-1/2 relative aspect-[16/10] md:aspect-auto md:min-h-[340px] bg-slate-100 overflow-hidden">
                    <Image
                      src={process?.image || fallbackImg}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-[#0F2854]/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
                      Step {stepNumber}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#064a9b]">
                      <span>Process {stepNumber}</span>
                      {linkedProduct?.productId && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500 font-semibold">
                            Model #{linkedProduct.productId}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-[#252B42] leading-snug">
                      {title}
                    </h2>

                    {description && (
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        {description}
                      </p>
                    )}

                    {linkedProduct?.title_en && (
                      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs md:text-sm text-slate-700">
                        <MdPrecisionManufacturing className="text-[#064a9b] text-lg shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#252B42] block">
                            Featured Equipment
                          </span>
                          <span className="text-slate-600">
                            {linkedProduct.title_en}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {slug && (
                        <Link
                          href={`/process/${slug}`}
                          className="inline-flex items-center gap-2 bg-[#064a9b] hover:bg-[#0F2854] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-xs transition-colors"
                        >
                          <span>View Process Details</span>
                          <MdArrowForward size={16} />
                        </Link>
                      )}
                      {linkedProduct?.slug && (
                        <Link
                          href={`/product/${linkedProduct.slug}`}
                          className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0F2854] border border-slate-200 text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                        >
                          <span>Explore Machine</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductProcesses;
