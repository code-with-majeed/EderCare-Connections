// Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/Images/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/#how-we-help" },
  { name: "Our Team", path: "/our-team/" },
  { name: "Blog", path: "/blogs/" },
  { name: "Services", path: "/#geriatric-care-services" },
  { name: "Contact", path: "/contact/" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape, and when resizing up to desktop
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Change the navbar background and shadow when the page is scrolled
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `relative font-['Manrope',sans-serif] text-base font-medium whitespace-nowrap transition-all duration-300 ease-out hover:text-[#2D5CB0] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:origin-right after:scale-x-0 after:bg-[#2D5CB0] after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:origin-left hover:after:scale-x-100 ${
      isActive
        ? "text-[#2D5CB0] after:origin-left after:scale-x-100"
        : "text-black"
    }`;

  const isLinkActive = (link) => {
    const [linkPath, linkHash] = link.path.split("#");
    // Compare without a trailing slash, so /our-team and /our-team/ both match
    const strip = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
    return (
      strip(pathname) === strip(linkPath) &&
      hash === (linkHash ? `#${linkHash}` : "")
    );
  };

  return (
    <nav
      className={`nav-enter sticky top-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled || isOpen
          ? "bg-white/95 shadow-md backdrop-blur-md"
          : "bg-transparent shadow-none"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-4 sm:h-16 lg:h-[72px]">
          {/* Logo */}
          <Link
            to="/"
            className="nav-logo group flex shrink-0 items-center transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <img
              src={logo}
              alt="ElderCare Connections"
              className="h-auto max-h-[44px] w-[130px] object-contain transition-all duration-300 sm:w-[160px] lg:w-[190px] xl:w-[230px]"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-[43px]">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={() => linkClass({ isActive: isLinkActive(link) })}
                style={{
                  animation: `fadeInDown 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + index * 0.07}s backwards`,
                }}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="tel:5404194387"
            className="nav-cta group relative hidden shrink-0 items-center justify-center overflow-hidden rounded-[30px] bg-[#2D5CB0] px-6 py-2.5 font-['Manrope',sans-serif] text-base font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#234a8f] hover:shadow-lg active:translate-y-0 active:scale-95 lg:flex xl:w-[220px] xl:px-0"
          >
            <span className="relative z-10">Free Phone Consultation</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>

          {/* Mobile / tablet toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white/70 text-gray-800 transition-all duration-300 hover:scale-105 hover:border-[#2D5CB0] hover:text-[#2D5CB0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] active:scale-90 lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className={`nav-icon h-6 w-6 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                isOpen ? "rotate-90" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu panel */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full overflow-hidden border-t border-gray-100 bg-white shadow-lg transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          isOpen
            ? "max-h-[calc(100dvh-3.5rem)] translate-y-0 opacity-100 sm:max-h-[calc(100dvh-4rem)]"
            : "pointer-events-none max-h-0 -translate-y-4 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-6 pt-3 sm:px-6">
          {navLinks.map((link, index) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              style={{
                animation: isOpen
                  ? `slideInLeft 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${0.08 + index * 0.06}s backwards`
                  : "none",
              }}
              className={() =>
                `block rounded-lg px-4 py-3 transition-all duration-300 hover:translate-x-1 ${
                  isLinkActive(link)
                    ? "bg-[#2D5CB0]/10 text-[#2D5CB0]"
                    : "text-black hover:bg-gray-50 hover:text-[#2D5CB0]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href="tel:5404194387"
            onClick={() => setIsOpen(false)}
            style={{
              animation: isOpen
                ? `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.08 + navLinks.length * 0.06}s backwards`
                : "none",
            }}
            className="group relative mt-3 flex w-full items-center justify-center overflow-hidden rounded-[30px] bg-[#2D5CB0] py-3 font-['Manrope',sans-serif] text-base font-medium text-white transition-all duration-300 hover:bg-[#234a8f] active:scale-95"
          >
            <span className="relative z-10">Free Phone Consultation</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
        </div>
      </div>

      {/* Keyframe animations injected inline */}
      <style>{`
        /* "from"-only keyframes + "backwards" fill keep hover/active transforms working after the entrance */
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-14px); filter: blur(3px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(14px); filter: blur(3px); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-22px); filter: blur(3px); }
        }
        @keyframes navDrop {
          from { opacity: 0; transform: translateY(-16px); }
        }
        @keyframes navPop {
          from { opacity: 0; transform: scale(0.92); }
        }
        @keyframes navIconDraw {
          from { stroke-dashoffset: 60; }
          to { stroke-dashoffset: 0; }
        }

        /* Navbar glides in on first load */
        .nav-enter {
          animation: navDrop 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        .nav-logo {
          animation: navPop 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.05s backwards;
        }

        .nav-cta {
          animation: navPop 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s backwards;
        }

        /* Hamburger / close icon draws itself each time it swaps */
        .nav-icon path {
          stroke-dasharray: 60;
          animation: navIconDraw 0.45s cubic-bezier(0.65, 0, 0.35, 1) backwards;
        }

        @media (prefers-reduced-motion: reduce) {
          nav,
          nav * {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;