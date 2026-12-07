"use client";
import Image from "next/image";
import Link from "next/link";
import NavLink from "./NavLink";
import { useEffect, useState } from "react";
import mainLogo from "../../../../public/assets/logo/main-logo.webp";
import { BsTelephonePlus, BsWhatsapp } from "react-icons/bs";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { MdArrowForward, MdVerifiedUser } from "react-icons/md";
import { TfiEmail } from "react-icons/tfi";
import { FaFacebookF, FaLinkedinIn, FaSquareXTwitter } from "react-icons/fa6";
import SubMenuBar from "./SubMenuBar";
import SubMenuForMobile from "./SubMenuForMobile";
import SafeEmailLink from "../SafeEmailLink";
import MenuLink from "./MenuLink";
import GoogleTranslate from "../GoogleTranslate/GoogleTranslate";
import NavbarSearch from "./NavbarSearch";

const NAV_ITEMS = [
  { path: "/", title: "Home" },
  { path: "/product", title: "Product", hasSubMenu: true },
  { path: "/about", title: "About Us" },
  { path: "/process", title: "Process" },
  { path: "/portfolio", title: "Portfolio" },
  { path: "/news", title: "News" },
  { path: "/contact", title: "Contact" },
];

const Navbar = ({ allCategories }) => {
  const [navToggle, setNavToggle] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [openSubMenus, setOpenSubMenus] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMegaMenu = () => {
    setMegaMenuOpen(false);
    setNavToggle(false);
  };

  return (
    <nav
      className={`z-40 w-full fixed top-0 left-0 right-0 bg-white border-b border-slate-200/80 transition-all duration-300 ${isSticky ? "nav_shadow" : ""
        }`}
    >
      {/* Top Accent Line + Collapsible Gray Utility Top Bar */}
      <div
        className={`hidden md:block bg-[#F1F5F9] overflow-hidden transition-all duration-300 ease-out ${isSticky
            ? "max-h-0 opacity-0 border-b-0 pointer-events-none"
            : "max-h-14 opacity-100 border-b border-slate-200/80"
          }`}
      >
        <div
          aria-hidden="true"
          className="h-[2.5px] w-full bg-gradient-to-r from-[#0F2854] via-[#064a9b] to-[#4177B7]"
        />
        <div className="main_container py-2 flex items-center justify-between gap-4">
          {/* Left: Badged Contact Info + Certification Note */}
          <div className="flex items-center gap-4 xl:gap-5">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://api.whatsapp.com/send?phone=+86-13902617335&text=Hello,%20I'm%20interested%20in%20your%20services.%20Could%20you%20share%20more%20details?"
              className="group flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-primary transition-colors"
            >
              <span className="w-6 h-6 rounded-full bg-white border border-slate-200/80 text-primary group-hover:bg-primary group-hover:border-primary group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                <BsTelephonePlus size={11} />
              </span>
              <span className="font-semibold text-secondary group-hover:text-primary transition-colors">
                +86-13902617335
              </span>
            </a>

            <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />

            <SafeEmailLink className="group flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-primary transition-colors">
              <span className="w-6 h-6 rounded-full bg-white border border-slate-200/80 text-primary group-hover:bg-primary group-hover:border-primary group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                <TfiEmail size={11} />
              </span>
              <SafeEmailLink textOnly={true} />
            </SafeEmailLink>

            <span
              className="hidden xl:inline-block h-3.5 w-px bg-slate-300"
              aria-hidden="true"
            />

            <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <MdVerifiedUser className="text-primary" size={14} />
              <span>ISO 9001 &amp; CE Certified Manufacturer</span>
            </span>
          </div>

          {/* Right: Social Icons + Quick Quote Link */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mr-1">
                Follow Us:
              </span>
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow KYD on X"
                href="https://x.com/KYD_Precision"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-slate-200/80 text-secondary hover:bg-primary hover:border-primary hover:text-white transition-colors text-[11px] shadow-2xs"
              >
                <FaSquareXTwitter />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow KYD on Facebook"
                href="https://www.facebook.com/guangdongkyd"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-slate-200/80 text-secondary hover:bg-primary hover:border-primary hover:text-white transition-colors text-[11px] shadow-2xs"
              >
                <FaFacebookF />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow KYD on LinkedIn"
                href="https://www.linkedin.com/company/guangdong-kyd-medical-mask-machinery/"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-slate-200/80 text-secondary hover:bg-primary hover:border-primary hover:text-white transition-colors text-[11px] shadow-2xs"
              >
                <FaLinkedinIn />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with KYD on WhatsApp"
                href="https://api.whatsapp.com/send?phone=+86-13902617335&text=Hello,%20I'm%20interested%20in%20your%20services.%20Could%20you%20share%20more%20details?"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-slate-200/80 text-secondary hover:bg-primary hover:border-primary hover:text-white transition-colors text-[11px] shadow-2xs"
              >
                <BsWhatsapp />
              </a>
            </div>

            <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />

            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-secondary transition-colors"
            >
              <span>Request Quote</span>
              <MdArrowForward size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="main_container flex justify-between items-center py-2.5 lg:py-0">
        {/* Logo */}
        <div className="nav_logo_side shrink-0">
          <NavLink href="/">
            <Image
              src={mainLogo}
              alt="KYD Precision Machinery"
              width={400}
              className="w-16 md:w-20"
              priority
            />
          </NavLink>
        </div>

        {/* Center Navigation Menu (Desktop) */}
        <div className="hidden lg:flex items-center justify-center flex-1 mx-3 xl:mx-6">
          <ul className="nav_manu flex text-[15px] xl:text-[16px] tracking-normal items-center justify-center gap-3 xl:gap-6 px-1 whitespace-nowrap text-secondary">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.path}
                data-menu-open={item.hasSubMenu && megaMenuOpen ? "true" : undefined}
                onPointerEnter={
                  item.hasSubMenu
                    ? (e) => {
                      if (e.pointerType !== "touch") setMegaMenuOpen(true);
                    }
                    : undefined
                }
                onPointerLeave={
                  item.hasSubMenu
                    ? (e) => {
                      if (e.pointerType !== "touch") setMegaMenuOpen(false);
                    }
                    : undefined
                }
                onBlur={
                  item.hasSubMenu
                    ? (e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setMegaMenuOpen(false);
                      }
                    }
                    : undefined
                }
                onKeyDown={
                  item.hasSubMenu
                    ? (e) => {
                      if (e.key === "Escape") setMegaMenuOpen(false);
                    }
                    : undefined
                }
                className="mx-1 xl:mx-1.5 py-5 whitespace-nowrap flex items-center"
              >
                <NavLink
                  href={item.path}
                  onClick={() => setMegaMenuOpen(false)}
                  className="inline-flex items-center gap-1 whitespace-nowrap font-semibold hover:text-primary transition-colors"
                >
                  <span className="whitespace-nowrap">{item.title}</span>
                  {item.hasSubMenu && (
                    <span
                      aria-hidden="true"
                      className={`text-sm leading-none font-semibold transition-transform duration-200 ${
                        megaMenuOpen ? "rotate-45 text-primary" : ""
                      }`}
                    >
                      +
                    </span>
                  )}
                </NavLink>
                {item.hasSubMenu && (
                  <SubMenuBar
                    allCategories={allCategories}
                    isOpen={megaMenuOpen}
                    onClose={closeMegaMenu}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side Controls: Language Switcher + Search Icon + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <NavbarSearch allCategories={allCategories} />
          <div className="hidden lg:block">
            <GoogleTranslate />
          </div>


          <button
            type="button"
            onClick={() => setNavToggle((prev) => !prev)}
            aria-label={navToggle ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={navToggle}
            className="lg:hidden w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 text-secondary flex items-center justify-center transition-colors cursor-pointer"
          >
            {navToggle ? (
              <IoClose size={20} />
            ) : (
              <svg
                className="fill-current"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 512 512"
              >
                <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop Overlay */}
      {navToggle && (
        <div
          onClick={() => setNavToggle(false)}
          className="fixed inset-0 bg-secondary/45 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 ${navToggle ? "left-0" : "-left-full"
          } w-[85%] max-w-[320px] h-screen bg-white shadow-2xl flex flex-col justify-between transition-all duration-300 z-50 p-5 overflow-y-auto lg:hidden`}
      >
        {/* Mobile Drawer Header */}
        <div className="flex items-center justify-between pb-4 mb-2 border-b border-slate-100">
          <NavLink href="/" onClick={() => setNavToggle(false)}>
            <Image src={mainLogo} alt="KYD Logo" width={100} className="w-16" priority />
          </NavLink>
          <button
            type="button"
            onClick={() => setNavToggle(false)}
            aria-label="Close menu"
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-secondary transition-colors cursor-pointer"
          >
            <IoClose size={22} />
          </button>
        </div>

        {/* Mobile Navigation List */}
        <div className="flex-grow overflow-y-auto">
          <ul className="mobile_nav_menu font-medium text-[15px] flex flex-col gap-1 text-secondary">
            {NAV_ITEMS.map((item) => (
              <li key={item.path} className="rounded-xl overflow-hidden">
                {item.hasSubMenu ? (
                  <div>
                    <div
                      onClick={() => setOpenSubMenus((prev) => !prev)}
                      className="flex items-center justify-between p-3 px-4 hover:bg-slate-50 cursor-pointer rounded-xl transition-colors"
                    >
                      <span>{item.title}</span>
                      {openSubMenus ? (
                        <span className="text-lg text-primary">
                          <IoIosArrowUp />
                        </span>
                      ) : (
                        <span className="text-lg text-slate-400">
                          <IoIosArrowDown />
                        </span>
                      )}
                    </div>
                    {openSubMenus && (
                      <SubMenuForMobile
                        allCategories={allCategories}
                        setNavToggle={setNavToggle}
                        openSubMenus={openSubMenus}
                      />
                    )}
                  </div>
                ) : (
                  <MenuLink
                    onClick={() => setNavToggle(false)}
                    href={item.path}
                    activeClassName="text-primary font-semibold bg-primary/10"
                    exact={item.path === "/"}
                    className="block p-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    {item.title}
                  </MenuLink>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Bottom Docked Language Switcher */}
        <div className="mt-auto pt-4 border-t border-slate-100">
          <GoogleTranslate />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
