"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MdArrowForward,
  MdClose,
  MdOutlineCategory,
  MdOutlineDescription,
  MdPrecisionManufacturing,
  MdSearch,
} from "react-icons/md";

const SITE_PAGES = [
  { title: "All Products", href: "/product", subtitle: "Browse full machinery catalog" },
  { title: "About Us", href: "/about", subtitle: "Company overview, R&D, and partners" },
  { title: "Manufacturing Process", href: "/process", subtitle: "Step-by-step production workflow" },
  { title: "Portfolio & Case Studies", href: "/portfolio", subtitle: "Completed projects, videos & honors" },
  { title: "News & Updates", href: "/news", subtitle: "Latest company & industry news" },
  { title: "Contact Us", href: "/contact", subtitle: "Request quotes & factory support" },
];

const NavbarSearch = ({ allCategories = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const router = useRouter();

  const { categories, products } = useMemo(() => {
    const categoryList = Array.isArray(allCategories) ? allCategories : [];
    const productMap = new Map();

    categoryList.forEach((category) => {
      const catProducts = Array.isArray(category?.products)
        ? category.products
        : [];
      catProducts.forEach((product) => {
        const key = product?._id || product?.slug || product?.title_en;
        if (key && !productMap.has(key)) {
          productMap.set(key, {
            ...product,
            categoryName: category?.name_en || "Industrial Machinery",
          });
        }
      });
    });

    return {
      categories: categoryList,
      products: Array.from(productMap.values()),
    };
  }, [allCategories]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!normalizedQuery) return [];
    return products
      .filter(
        (p) =>
          p?.title_en?.toLowerCase().includes(normalizedQuery) ||
          p?.categoryName?.toLowerCase().includes(normalizedQuery)
      )
      .slice(0, 6);
  }, [products, normalizedQuery]);

  const matchedCategories = useMemo(() => {
    if (!normalizedQuery) return categories.slice(0, 6);
    return categories
      .filter((c) => c?.name_en?.toLowerCase().includes(normalizedQuery))
      .slice(0, 5);
  }, [categories, normalizedQuery]);

  const matchedPages = useMemo(() => {
    if (!normalizedQuery) return [];
    return SITE_PAGES.filter(
      (page) =>
        page.title.toLowerCase().includes(normalizedQuery) ||
        page.subtitle.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const closeSearch = () => {
    setIsOpen(false);
    setQuery("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!normalizedQuery) return;

    if (matchedProducts[0]) {
      const target = matchedProducts[0];
      closeSearch();
      router.push(`/product/${target.slug || target._id}`);
      return;
    }
    if (matchedCategories[0]) {
      const target = matchedCategories[0];
      closeSearch();
      router.push(`/category/${target.slug || target._id}`);
      return;
    }
    if (matchedPages[0]) {
      const target = matchedPages[0];
      closeSearch();
      router.push(target.href);
    }
  };

  const hasResults =
    matchedProducts.length > 0 ||
    matchedCategories.length > 0 ||
    matchedPages.length > 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Search products and categories"
        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-primary text-secondary hover:text-white border border-slate-200/80 hover:border-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
      >
        <MdSearch size={19} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-secondary/45 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={closeSearch}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-[0_24px_60px_rgba(15,40,84,0.2)] overflow-hidden"
          >
            {/* Search Input Header */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200/80 bg-[#F8FAFC]"
            >
              <MdSearch size={22} className="text-primary shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search machines, categories, or pages..."
                className="w-full bg-transparent text-secondary placeholder-slate-400 text-sm sm:text-base focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-semibold text-slate-400 hover:text-secondary px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="w-8 h-8 rounded-full hover:bg-slate-200/70 text-slate-500 hover:text-secondary flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <MdClose size={20} />
              </button>
            </form>

            {/* Results Body */}
            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5 space-y-5">
              {!normalizedQuery ? (
                <>
                  {matchedCategories.length > 0 && (
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 px-1">
                        Popular Machinery Categories
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {matchedCategories.map((cat) => (
                          <Link
                            key={cat?._id || cat?.slug}
                            href={`/category/${cat?.slug || cat?._id}`}
                            onClick={closeSearch}
                            className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200/80 hover:border-primary/40 hover:bg-primary/5 text-sm font-medium text-secondary hover:text-primary transition-colors"
                          >
                            <span className="flex items-center gap-2 truncate">
                              <MdOutlineCategory className="text-primary shrink-0" />
                              <span className="truncate">{cat?.name_en}</span>
                            </span>
                            <MdArrowForward className="text-slate-400 shrink-0" size={15} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 px-1">
                      Quick Links
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SITE_PAGES.map((page) => (
                        <Link
                          key={page.href}
                          href={page.href}
                          onClick={closeSearch}
                          className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-primary text-xs font-semibold text-secondary hover:text-white transition-colors"
                        >
                          {page.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : hasResults ? (
                <>
                  {matchedProducts.length > 0 && (
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                        Machinery &amp; Products
                      </p>
                      <ul className="divide-y divide-slate-100">
                        {matchedProducts.map((product) => (
                          <li key={product?._id || product?.slug}>
                            <Link
                              href={`/product/${product?.slug || product?._id}`}
                              onClick={closeSearch}
                              className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F8FAFC] transition-colors"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                  <MdPrecisionManufacturing size={17} />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-secondary group-hover:text-primary truncate">
                                    {product?.title_en}
                                  </p>
                                  <p className="text-xs text-slate-400 truncate">
                                    {product?.categoryName}
                                  </p>
                                </div>
                              </div>
                              <MdArrowForward
                                size={16}
                                className="text-slate-300 group-hover:text-primary shrink-0"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchedCategories.length > 0 && (
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                        Categories
                      </p>
                      <ul className="divide-y divide-slate-100">
                        {matchedCategories.map((cat) => (
                          <li key={cat?._id || cat?.slug}>
                            <Link
                              href={`/category/${cat?.slug || cat?._id}`}
                              onClick={closeSearch}
                              className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F8FAFC] transition-colors"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                                  <MdOutlineCategory size={17} />
                                </span>
                                <span className="text-sm font-semibold text-secondary group-hover:text-primary truncate">
                                  {cat?.name_en}
                                </span>
                              </div>
                              <MdArrowForward
                                size={16}
                                className="text-slate-300 group-hover:text-primary shrink-0"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchedPages.length > 0 && (
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                        Pages
                      </p>
                      <ul className="divide-y divide-slate-100">
                        {matchedPages.map((page) => (
                          <li key={page.href}>
                            <Link
                              href={page.href}
                              onClick={closeSearch}
                              className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F8FAFC] transition-colors"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-8 h-8 rounded-lg bg-slate-100 text-secondary flex items-center justify-center shrink-0">
                                  <MdOutlineDescription size={17} />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-secondary group-hover:text-primary truncate">
                                    {page.title}
                                  </p>
                                  <p className="text-xs text-slate-400 truncate">
                                    {page.subtitle}
                                  </p>
                                </div>
                              </div>
                              <MdArrowForward
                                size={16}
                                className="text-slate-300 group-hover:text-primary shrink-0"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-sm font-semibold text-secondary mb-1">
                    No results found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-xs text-slate-500 mb-4">
                    Try searching for mask machinery, nonwoven equipment, or browse all products.
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <Link
                      href="/product"
                      onClick={closeSearch}
                      className="px-4 py-2 rounded-lg bg-primary hover:bg-secondary text-white text-xs font-semibold transition-colors"
                    >
                      Browse All Products
                    </Link>
                    <Link
                      href="/contact"
                      onClick={closeSearch}
                      className="px-4 py-2 rounded-lg border border-slate-200 hover:border-primary text-secondary text-xs font-semibold transition-colors"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarSearch;
