import Link from "next/link";
import Image from "next/image";
import getPortfolioImage from "../../../../../lib/getPortfolioImage";
import { MdArrowForward } from "react-icons/md";
import fallbackImg from "../../../../../../public/assets/no-image.webp";

const RelatedImagePortfolio = async ({ slug }) => {
  const relatedPortfolioImages = await getPortfolioImage();

  const filteredPortfolios = (relatedPortfolioImages?.data || [])
    .filter((item) => item?.slug !== slug && item?._id !== slug)
    .slice(0, 5);

  if (filteredPortfolios.length === 0) {
    return null;
  }

  return (
    <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200/80">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-[#0F2854]">Related Projects</h3>
        <div className="h-1 w-10 bg-[#0F766E] rounded-full" />
      </div>

      {/* Vertical List */}
      <div className="flex flex-col gap-5">
        {filteredPortfolios.map((item) => (
          <Link
            key={item._id || item.slug}
            href={`/portfolio/${item.slug}`}
            className="group flex gap-4 items-start"
          >
            {/* Thumbnail */}
            <div className="relative w-24 h-20 shrink-0 bg-white rounded-xl overflow-hidden border border-slate-200/80">
              <Image
                src={item?.image || fallbackImg}
                alt={item?.name_en || "Related Portfolio"}
                fill
                sizes="96px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Text Info */}
            <div className="flex flex-col">
              <h4 className="text-sm font-bold text-[#0F2854] line-clamp-2 leading-snug group-hover:text-[#0F766E] transition-colors mb-1.5">
                {item?.name_en}
              </h4>
              <span className="text-xs font-semibold text-[#0F766E] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                View Case <MdArrowForward />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* View All Button */}
      <div className="mt-8 pt-4 border-t border-slate-200/80">
        <Link
          href="/portfolio"
          className="block w-full text-center py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0F2854] hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-all"
        >
          View All Portfolios
        </Link>
      </div>
    </div>
  );
};

export default RelatedImagePortfolio;
