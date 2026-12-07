"use client";

import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import NavLink from "./NavLink";

const INITIAL_PRODUCT_LIMIT = 6;

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  // Shorthand with allow-discrete intentionally drops in browsers without discrete display support.
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  probe.getBoundingClientRect();
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

const SubMenuBar = ({ allCategories, isOpen = false, onClose, setNavToggle }) => {
  const [expandedCategories, setExpandedCategories] = useState({});
  const menuRef = useRef(null);
  const closeTokenRef = useRef(0);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    if (isOpen) {
      closeTokenRef.current += 1;
      el.removeAttribute("data-closing");
      el.hidden = false;
      return;
    }

    if (el.hidden) return;

    const token = ++closeTokenRef.current;
    if (canTransitionDisplay()) {
      el.hidden = true;
      return;
    }

    el.setAttribute("data-closing", "");
    const finishClose = async () => {
      const animations = el.getAnimations?.() || [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      }
      if (closeTokenRef.current !== token) return;
      if (el.hasAttribute("data-closing")) {
        el.removeAttribute("data-closing");
        el.hidden = true;
      }
    };
    finishClose();
  }, [isOpen]);

  const toggleCategory = (categoryKey) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryKey]: !prev[categoryKey],
    }));
  };

  const handleLinkClick = () => {
    setExpandedCategories({});
    onClose?.();
    setNavToggle?.(false);
  };

  return (
    <div
      ref={menuRef}
      hidden
      className="sub_nav_manu absolute top-full left-0 right-0 w-full z-40 bg-white text-slate-800 border-t border-slate-100 shadow-[0_20px_50px_rgba(15,23,42,0.12)] font-normal tracking-normal whitespace-normal normal-case"
    >
      <div className="sub_nav_manu_scroll">
        <div className="main_container py-7 px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 items-start">
            {allCategories?.map((service, i) => {
              const categoryKey = service?._id || service?.slug || String(i);
              const products = service?.products || [];
              const isExpanded = !!expandedCategories[categoryKey];
              const hasMore = products.length > INITIAL_PRODUCT_LIMIT;
              const visibleProducts = isExpanded
                ? products
                : products.slice(0, INITIAL_PRODUCT_LIMIT);

              return (
                <div key={categoryKey} className="w-full min-w-0 flex flex-col">
                  <NavLink
                    onClick={handleLinkClick}
                    href={`/category/${service?.slug || service?._id}`}
                    className="text-[13px] font-semibold uppercase tracking-wider pb-2.5 mb-2.5 border-b border-slate-200 text-secondary hover:text-primary flex items-center justify-between gap-2 transition-colors break-words"
                  >
                    <span>{service?.name_en}</span>
                    {products.length > 0 && (
                      <span className="text-[11px] font-medium text-slate-400 tabular-nums shrink-0">
                        {products.length}
                      </span>
                    )}
                  </NavLink>

                  <ul className="flex flex-col gap-0.5">
                    {visibleProducts.map((product, j) => (
                      <li key={product?._id || j} className="w-full">
                        <NavLink
                          onClick={handleLinkClick}
                          href={`/product/${product?.slug || product?._id}`}
                          className="text-[13px] font-normal block px-2.5 py-1.5 -mx-2.5 rounded-md text-slate-600 hover:text-primary hover:bg-slate-50 leading-snug transition-colors break-words normal-case"
                        >
                          {product?.title_en}
                        </NavLink>
                      </li>
                    ))}
                  </ul>

                  {hasMore && (
                    <button
                      type="button"
                      onClick={() => toggleCategory(categoryKey)}
                      aria-expanded={isExpanded}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary py-1 transition-colors cursor-pointer self-start"
                    >
                      <span>
                        {isExpanded
                          ? "Show less"
                          : `See more (${products.length - INITIAL_PRODUCT_LIMIT})`}
                      </span>
                      <IoIosArrowDown
                        className={`text-sm transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubMenuBar;
