// Footer.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/Images/footerlogo.png";

const LocationIcon = () => (
  <svg
    className="footer-pin h-5 w-5 shrink-0 transition-transform duration-300 group-hover/location:scale-110"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.34 18.34H5.67V9.75h2.67v8.59zM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.76h-2.66v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25H10.03V9.75h2.56v1.17h.04c.36-.68 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72z" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const socialClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-90 sm:h-10 sm:w-10 sm:bg-transparent";

const underlineLink =
  "relative inline-block transition-colors duration-300 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);

  // Intersection observer for entrance animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  // "backwards" fill (instead of "both") so hover/active transforms still work after the entrance ends
  const anim = (delay = 0) => ({
    animation: isVisible
      ? `footerFadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s backwards`
      : "none",
    opacity: isVisible ? undefined : 0,
  });

  return (
    <footer
      ref={footerRef}
      className="group/footer w-full bg-[#2B5DB3] font-['Manrope',sans-serif] text-white"
    >
      {/* Top section */}
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-8 sm:pb-7 lg:px-11">
        {/*
          Mobile: one centered stack  (logo → location → button → socials)
          sm+:    2x2 grid            (logo | button  /  location | socials)
        */}
        <div className="flex flex-col items-center gap-5 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-x-6 sm:gap-y-5">
          {/* Logo */}
          <Link
            to="/"
            style={anim(0.1)}
            className="footer-logo flex flex-row items-center justify-center gap-3 transition-transform duration-300 hover:scale-[1.03] active:scale-95 sm:col-start-1 sm:row-start-1 sm:justify-self-start"
            aria-label="ElderCare Connections home"
          >
            {/* Swirl only: the colored logo cropped so just the swirl shows */}
            <div
              className="relative shrink-0 overflow-hidden"
              style={{ width: 49, height: 44 }}
            >
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="footer-swirl absolute max-w-none"
                style={{ width: 203, left: -60, top: -8 }}
              />
            </div>

            <span className="leading-tight text-white">
              <span className="block text-lg font-medium tracking-tight">
                ElderCare Connections
              </span>
              <span className="block text-xs italic text-white/90">
                Creative Solutions to Aging
              </span>
            </span>
          </Link>

          {/* Location */}
          <p
            style={anim(0.3)}
            className="group/location flex w-full max-w-[340px] flex-col items-center gap-1.5 rounded-xl bg-white/10 px-4 py-3 text-center text-[13px] font-medium leading-snug transition-colors duration-300 hover:text-white sm:col-start-1 sm:row-start-2 sm:min-w-0 sm:max-w-none sm:flex-row sm:items-center sm:gap-2 sm:rounded-none sm:bg-transparent sm:p-0 sm:text-left sm:text-sm"
          >
            <LocationIcon />
            <span>
              Fredericksburg, Stafford, Caroline, King George, and Spotsylvania
            </span>
          </p>

          {/* CTA */}
          <a
            href="tel:5404194387"
            style={anim(0.2)}
            className="group relative w-full max-w-[340px] overflow-hidden rounded-full bg-white px-6 py-3 text-center text-sm font-medium text-gray-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B5DB3] active:translate-y-0 active:scale-95 sm:col-start-2 sm:row-start-1 sm:w-auto sm:max-w-none sm:shrink-0 sm:justify-self-end"
          >
            <span className="relative z-10">Free Phone Consultation</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#2B5DB3]/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>

          {/* Socials */}
          {/* <div
            style={anim(0.4)}
            className="flex items-center justify-center gap-3 sm:col-start-2 sm:row-start-2 sm:shrink-0 sm:justify-self-end sm:gap-1"
          >
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={socialClass}
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={socialClass}
            >
              <FacebookIcon />
            </a>
          </div> */}
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          animation: isVisible
            ? "footerLineGrow 1.2s cubic-bezier(0.65, 0, 0.35, 1) 0.5s backwards"
            : "none",
          transform: isVisible ? undefined : "scaleX(0)",
        }}
        className="h-px w-full origin-left bg-white/90"
      />

      {/* Bottom bar */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-2 px-4 py-5 text-xs sm:grid-cols-3 sm:gap-2 sm:px-8 sm:py-4 lg:px-11">
        <p
          style={anim(0.6)}
          className="order-3 text-center text-white/80 sm:order-1 sm:text-left sm:text-white"
        >
          © {new Date().getFullYear()} ElderCare Connections
        </p>

        <div
          style={anim(0.65)}
          className="order-1 text-center sm:order-2"
        >
          <Link to="/privacy/" className={underlineLink}>
            Privacy Policy
          </Link>
        </div>

        <p
          style={anim(0.7)}
          className="order-2 text-center sm:order-3 sm:text-right"
        >
          Web Services By{" "}
          <a
            href="https://mradevelopers.com"
            target="_blank"
            rel="noopener noreferrer"
            className={underlineLink}
          >
            MRA Developers
          </a>
        </p>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap');

        @keyframes footerFadeUp {
          from {
            opacity: 0;
            transform: translateY(26px);
            filter: blur(4px);
          }
        }
        @keyframes footerLineGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes footerPinBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        /* Swirl tilts gently when the logo is hovered */
        .footer-swirl {
          transform-origin: 85px 30px;
          transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .footer-logo:hover .footer-swirl {
          transform: rotate(-8deg) scale(1.06);
        }

        /* Location pin bobs on hover */
        .group\\/location:hover .footer-pin {
          animation: footerPinBob 0.8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          footer * {
            animation: none !important;
            transition: none !important;
          }
          footer [style*="opacity: 0"] {
            opacity: 1 !important;
          }
          footer [style*="scaleX(0)"] {
            transform: none !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;