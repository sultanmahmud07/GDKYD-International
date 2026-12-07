import Image from "next/image";
import Link from "next/link";
import { MdArrowForward } from "react-icons/md";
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
    <section className="py-12 md:py-20 bg-white">
      <div className="main_container">
        {activeProcesses.length === 0 ? (
          <div className="py-12 text-center text-slate-500 border border-slate-200 rounded-lg">
            No manufacturing processes available at the moment.
          </div>
        ) : (
          <div className="flex flex-col gap-16 md:gap-24">
            {activeProcesses.map((process, index) => {
              const stepNumber = String(index + 1).padStart(2, "0");
              const isReversed = index % 2 === 1;
              const isTeal = index % 2 === 0;
              const accentBg = isTeal ? "bg-[#0F766E]" : "bg-[#064a9b]";
              const accentText = isTeal ? "text-[#0F766E]" : "text-[#064a9b]";
              const buttonBg = isTeal
                ? "bg-[#0F766E] hover:bg-[#0F2854]"
                : "bg-[#064a9b] hover:bg-[#0F2854]";

              const title = process?.title_en || "Manufacturing Process";
              const description = process?.description_en || "";
              const slug = process?.slug;
              const linkedProduct = process?.product;

              const processImages = Array.from(
                new Set(
                  [
                    process?.image,
                    ...(Array.isArray(process?.images) ? process.images : []),
                  ].filter(Boolean)
                )
              );
              const primaryImage = processImages[0] || fallbackImg;
              const extraImages = processImages.slice(1, 4);

              return (
                <article
                  key={process?._id || slug || index}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  {/* Image Column with Offset Accent Bar (No Card Shadow) */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div
                      className={`relative ${
                        isReversed ? "pr-3 sm:pr-4" : "pl-3 sm:pl-4"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-5 bottom-5 w-3 sm:w-4 ${accentBg} ${
                          isReversed ? "right-0" : "left-0"
                        }`}
                      />
                      <div className="relative w-full aspect-[4/3] bg-[#F4F6F9] overflow-hidden">
                        <Image
                          src={primaryImage}
                          alt={title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Multi-Image Thumbnails Preview if Present */}
                    {extraImages.length > 0 && (
                      <div
                        className={`grid grid-cols-3 gap-2.5 mt-3 ${
                          isReversed ? "pr-3 sm:pr-4" : "pl-3 sm:pl-4"
                        }`}
                      >
                        {extraImages.map((imgSrc, imgIdx) => (
                          <div
                            key={`${imgSrc}-${imgIdx}`}
                            className="relative aspect-[16/10] bg-[#F4F6F9] overflow-hidden"
                          >
                            <Image
                              src={imgSrc}
                              alt={`${title} gallery ${imgIdx + 2}`}
                              fill
                              sizes="150px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Text Column (Flat Open Layout, No Card Shadow) */}
                  <div
                    className={`lg:col-span-7 flex flex-col items-start ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span
                      className={`text-xs md:text-sm font-semibold mb-2 ${accentText}`}
                    >
                      Process {stepNumber}
                      {linkedProduct?.productId
                        ? ` · Model #${linkedProduct.productId}`
                        : ""}
                    </span>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2854] leading-tight mb-4">
                      {title}
                    </h2>

                    {description && (
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                        {description}
                      </p>
                    )}

                    {linkedProduct?.title_en && (
                      <p className="text-slate-500 text-sm leading-relaxed mb-6">
                        <span className="font-semibold text-[#0F2854]">
                          Featured Equipment:{" "}
                        </span>
                        {linkedProduct.title_en}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      {slug && (
                        <Link
                          href={`/process/${slug}`}
                          className={`inline-flex items-center gap-2 text-white text-sm font-semibold px-7 py-3 transition-colors ${buttonBg}`}
                        >
                          <span>View Details</span>
                          <MdArrowForward size={16} />
                        </Link>
                      )}
                      {linkedProduct?.slug && (
                        <Link
                          href={`/product/${linkedProduct.slug}`}
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${accentText}`}
                        >
                          <span>Explore Machine</span>
                          <MdArrowForward size={15} />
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
