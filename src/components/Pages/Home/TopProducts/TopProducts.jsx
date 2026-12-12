import Link from "next/link";
import getProducts from "../../../../lib/getProducts";
import ProductCard from "./ProductCard";
import { MdArrowForward } from "react-icons/md";

const TopProducts = async () => {
    const searchParams = { limit: 8, page: 1, viewOnHomepage: "true" };
    const res = await getProducts(searchParams);
    const topProducts = res?.data?.data || [];

    return (
        <section className="py-6 md:py-16 bg-white">
            <div className="main_container">
                {/* Centered Section Header */}
                <div className="text-center w-full md:max-w-2xl mx-auto mb-8 md:mb-12">
                    <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-[10px] md:text-xs font-bold uppercase tracking-wider rounded-full mb-2 md:mb-3">
                        Featured Equipment
                    </span>
                    <h2 className="text-xl md:text-4xl font-bold text-[#252B42] mb-3 leading-tight">
                        Our Flagship Production Machinery
                    </h2>
                    {/* <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                        Discover our most popular automated solutions, trusted by
                        manufacturers worldwide for precision and high-speed output.
                    </p> */}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-7">
                    {topProducts.map((item, i) => (
                        <ProductCard key={item._id || i} product={item} index={i} />
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-6 md:mt-12 text-center">
                    <Link
                        href="/product"
                        className="inline-flex items-center gap-2 bg-[#0F2854] hover:bg-[#0F766E] text-white text-xs md:text-sm font-semibold px-5 md:px-7 py-1 md:py-3 rounded-lg shadow-sm transition-colors"
                    >
                        <span>View All Products</span>
                        <MdArrowForward size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default TopProducts;
