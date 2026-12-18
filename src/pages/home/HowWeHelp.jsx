// HowWeHelp.jsx
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const AdvocacyIcon = () => (
  <svg {...iconProps}>
    <circle cx="16" cy="9" r="3.5" />
    <path d="M16 15v14h12l5 10" />
    <path d="M16 22h10" />
    <path d="M11 24a11 11 0 1 0 15 14" />
  </svg>
);

const CareIcon = () => (
  <svg {...iconProps}>
    <path d="M24 20c-5-3.5-9-7-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 4-4 7.5-9 11z" />
    <path d="M4 32h8l8 3h8a3 3 0 0 0 0-6h-7" />
    <path d="M12 34l12 6 14-8a3 3 0 0 0-3-5l-8 3" />
  </svg>
);

const FamilyIcon = () => (
  <svg {...iconProps}>
    <circle cx="24" cy="12" r="5" />
    <circle cx="11" cy="26" r="4.5" />
    <circle cx="37" cy="26" r="4.5" />
    <path d="M14 22c2-3 5-5 10-5s8 2 10 5" />
    <path d="M3 41c0-5 3-8 8-8s8 3 8 8" />
    <path d="M29 41c0-5 3-8 8-8s8 3 8 8" />
    <path d="M15 41c0-5 4-8 9-8s9 3 9 8" />
  </svg>
);

// Route of the Contact Us page
const CONTACT_PATH = "/contact/";

const services = [
  {
    title: "Advocacy",
    description:
      "We help ensure your loved one's needs, preferences, and dignity remain at the center of every decision.",
    Icon: AdvocacyIcon,
    accent: "#FDE587",
  },
  {
    title: "Care Coordination",
    description:
      "From healthcare providers to daily support, we help coordinate the moving pieces of care.",
    Icon: CareIcon,
    accent: "#E8B9AE",
  },
  {
    title: "Family Guidance",
    description:
      "Clear, professional guidance to help families make confident decisions with less stress.",
    Icon: FamilyIcon,
    accent: "#93A8D5",
  },
];

const HowWeHelp = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hwh-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".hwh-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-we-help"
      ref={sectionRef}
      className="relative w-full scroll-mt-[72px] overflow-hidden bg-gradient-to-br from-[#FBF1EC] via-[#FDFBF7] to-[#F6F3F1]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Libre+Baskerville:wght@500;600;700&display=swap');

        /* ---------- Entrance ---------- */
        .hwh-animate {
          opacity: 0;
        }

        .hwh-animate.hwh-visible {
          opacity: 1;
          animation: hwh-rise 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes hwh-rise {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.97);
            filter: blur(4px);
          }
        }

        .hwh-animate.hwh-card-1 { --base: 0.1s;  animation-delay: 0.1s; }
        .hwh-animate.hwh-card-2 { --base: 0.25s; animation-delay: 0.25s; }
        .hwh-animate.hwh-card-3 { --base: 0.4s;  animation-delay: 0.4s; }
        .hwh-animate.hwh-cta    { animation-delay: 0.6s; }

        /* Eyebrow + underline */
        .hwh-eyebrow-line {
          transform: scaleX(0);
          transform-origin: left;
        }
        .hwh-animate.hwh-visible .hwh-eyebrow-line {
          animation: hwh-line 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.35s forwards;
        }
        @keyframes hwh-line {
          to { transform: scaleX(1); }
        }
        .hwh-animate.hwh-visible .hwh-sub {
          animation: hwh-text 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards;
        }

        /* ---------- Card ---------- */
        .hwh-card {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          -webkit-tap-highlight-color: transparent;
          transition:
            transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.5s ease;
        }

        /* soft glow blob in the corner */
        .hwh-card::before {
          content: '';
          position: absolute;
          right: -40px;
          top: -40px;
          width: 150px;
          height: 150px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%);
          z-index: -1;
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        /* light sweep */
        .hwh-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.16) 50%, transparent 70%);
          transform: translateX(-120%);
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        /* accent bar grows on hover */
        .hwh-bar {
          transform: scaleX(0.35);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hwh-icon-wrap {
          transition:
            transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
            background-color 0.4s ease;
        }
        .hwh-arrow {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
          opacity: 0.75;
        }

        @media (hover: hover) and (pointer: fine) {
          .hwh-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 28px 54px -14px rgba(45, 93, 177, 0.45);
          }
          .hwh-card:hover::before {
            transform: scale(1.5);
          }
          .hwh-card:hover::after {
            transform: translateX(120%);
          }
          .hwh-card:hover .hwh-bar {
            transform: scaleX(1);
          }
          .hwh-card:hover .hwh-icon-wrap {
            transform: scale(1.08) rotate(-5deg);
            background-color: rgba(255,255,255,0.22);
          }
          .hwh-card:hover .hwh-arrow,
          .hwh-link:hover .hwh-arrow {
            transform: translateX(4px);
            opacity: 1;
          }
        }
        .hwh-card:active {
          transform: scale(0.985);
        }

        /* ---------- Icon line-draw on reveal ---------- */
        .hwh-card.hwh-visible .hwh-icon path,
        .hwh-card.hwh-visible .hwh-icon circle {
          stroke-dasharray: 200;
          animation: hwh-draw 1.4s cubic-bezier(0.65, 0, 0.35, 1) backwards;
          animation-delay: calc(var(--base, 0s) + 0.3s);
        }

        @keyframes hwh-draw {
          from { stroke-dashoffset: 200; }
          to { stroke-dashoffset: 0; }
        }

        /* ---------- Card text ---------- */
        .hwh-card.hwh-visible h3,
        .hwh-card.hwh-visible p,
        .hwh-card.hwh-visible .hwh-link {
          animation: hwh-text 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
        .hwh-card.hwh-visible h3        { animation-delay: calc(var(--base, 0s) + 0.35s); }
        .hwh-card.hwh-visible p         { animation-delay: calc(var(--base, 0s) + 0.45s); }
        .hwh-card.hwh-visible .hwh-link { animation-delay: calc(var(--base, 0s) + 0.55s); }

        @keyframes hwh-text {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
        }

        /* ---------- Decorative circle ---------- */
        .hwh-circle {
          animation: hwh-pulse 8s ease-in-out infinite;
        }
        @keyframes hwh-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }
        .hwh-orb-1 { animation: hwh-drift-a 16s ease-in-out infinite; }
        .hwh-orb-2 { animation: hwh-drift-b 20s ease-in-out infinite; }
        @keyframes hwh-drift-a {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 20px); }
        }
        @keyframes hwh-drift-b {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-28px, -22px); }
        }

        /* ---------- CTA button ---------- */
        .hwh-btn {
          position: relative;
          overflow: hidden;
          transition:
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            background-color 0.3s ease;
        }
        .hwh-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%);
          transform: translateX(-100%);
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (hover: hover) and (pointer: fine) {
          .hwh-btn:hover::before { transform: translateX(100%); }
          .hwh-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 14px 30px -10px rgba(45, 93, 177, 0.55);
          }
        }
        .hwh-btn:active {
          transform: translateY(0) scale(0.98);
        }

        /* ---------- Reduced motion ---------- */
        @media (prefers-reduced-motion: reduce) {
          .hwh-animate,
          .hwh-animate.hwh-visible,
          .hwh-animate.hwh-visible .hwh-sub {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }
          .hwh-eyebrow-line,
          .hwh-animate.hwh-visible .hwh-eyebrow-line {
            transform: scaleX(1);
            animation: none;
          }
          .hwh-circle,
          .hwh-orb-1,
          .hwh-orb-2,
          .hwh-card.hwh-visible h3,
          .hwh-card.hwh-visible p,
          .hwh-card.hwh-visible .hwh-link,
          .hwh-card.hwh-visible .hwh-icon path,
          .hwh-card.hwh-visible .hwh-icon circle {
            animation: none !important;
          }
          .hwh-card,
          .hwh-card::before,
          .hwh-card::after,
          .hwh-bar,
          .hwh-icon-wrap,
          .hwh-arrow,
          .hwh-btn,
          .hwh-btn::before {
            transition: none;
          }
          .hwh-bar { transform: scaleX(1); }
          .hwh-card:hover,
          .hwh-card:active,
          .hwh-card:hover .hwh-icon-wrap,
          .hwh-card:hover .hwh-arrow,
          .hwh-btn:hover,
          .hwh-btn:active {
            transform: none;
          }
        }
      `}</style>

      {/* Decorative blue circle (top-left) */}
      <div
        aria-hidden="true"
        className="hwh-circle pointer-events-none absolute -left-32 -top-32 h-[200px] w-[200px] rounded-full border-[3px] border-[#1E90E8] sm:-left-40 sm:-top-40 sm:h-[280px] sm:w-[280px] lg:-left-56 lg:-top-56 lg:h-[420px] lg:w-[420px]"
      />

      {/* Soft colour orbs (decorative) */}
      <div
        aria-hidden="true"
        className="hwh-orb-1 pointer-events-none absolute -right-24 top-10 h-56 w-56 rounded-full bg-[#93A8D5]/25 blur-3xl sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="hwh-orb-2 pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#FDE587]/35 blur-3xl sm:h-72 sm:w-72"
      />

      {/* Narrower main container */}
      <div className="relative mx-auto max-w-[1100px] px-4 py-10 min-[480px]:py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Heading */}
        <div className="hwh-animate mx-auto max-w-[720px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 font-['Manrope',sans-serif] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2D5DB1] ring-1 ring-[#2D5DB1]/15 backdrop-blur-sm sm:text-xs">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#2D5DB1]"
            />
            How We Help
          </span>

          <h2
            className="
              mx-auto mt-4 w-full whitespace-nowrap
              font-['Libre_Baskerville',serif] font-semibold capitalize text-[#252525]
              text-[length:clamp(18px,7vw,38px)] leading-[1.35]
              sm:mt-5
              md:whitespace-normal md:text-[32px] md:leading-[48px]
              lg:text-[38px] lg:leading-[60px]
            "
          >
            Guidance And Support
            <br className="md:hidden" />{" "}
            At Every Step
          </h2>

          <span
            aria-hidden="true"
            className="hwh-eyebrow-line mx-auto mt-3 block h-1 w-14 rounded-full bg-[#2D5DB1] sm:mt-4 sm:w-16"
          />

          <p
            className="hwh-sub mx-auto mt-4 max-w-[560px] font-['Manrope',sans-serif] text-[14px] leading-[22px] text-[#555] min-[400px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7"
            style={{ textWrap: "pretty" }}
          >
            Three ways we stand beside you — so decisions feel clearer, calmer,
            and never yours to carry alone.
          </p>
        </div>

        {/* Cards: 1 column on mobile, 3 equal-height columns from md up */}
        <div className="mx-auto mt-8 grid max-w-[360px] grid-cols-1 items-stretch gap-4 min-[480px]:gap-5 sm:mt-10 md:max-w-[780px] md:grid-cols-3 md:gap-4 lg:mt-12 lg:max-w-[940px] lg:gap-6">
          {services.map(({ title, description, Icon, accent }, index) => (
            <article
              key={title}
              className={`hwh-animate hwh-card-${index + 1} hwh-card flex h-full w-full flex-col items-start justify-start rounded-[14px] bg-gradient-to-br from-[#2D5DB1] to-[#24509A] p-5 text-left text-white shadow-lg shadow-blue-900/10 min-[400px]:p-6 md:p-5 lg:p-7`}
            >
              {/* Icon badge */}
              <div className="hwh-icon-wrap flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 min-[400px]:h-[52px] min-[400px]:w-[52px] lg:h-14 lg:w-14">
                <div
                  className="hwh-icon h-7 w-7 min-[400px]:h-8 min-[400px]:w-8 lg:h-9 lg:w-9"
                  style={{ aspectRatio: "1 / 1" }}
                >
                  <Icon />
                </div>
              </div>

              {/* accent bar */}
              <span
                aria-hidden="true"
                className="hwh-bar mt-4 block h-1 w-12 rounded-full lg:mt-5"
                style={{ backgroundColor: accent }}
              />

              {/* Heading */}
              <h3
                className="mt-3 w-full text-left text-[17px] leading-tight min-[400px]:text-[18px] md:text-[16px] lg:mt-4 lg:text-[20px]"
                style={{
                  color: "#FFF",
                  fontFamily: "Manrope, sans-serif",
                  fontStyle: "normal",
                  fontWeight: 600,
                }}
              >
                {title}
              </h3>

              {/* Description */}
              <p
                className="mt-2 w-full flex-1 text-left text-[13.5px] leading-[1.6] text-white/90 min-[400px]:text-[14px] md:text-[13px] lg:text-[15px]"
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontStyle: "normal",
                  fontWeight: 400,
                  textWrap: "pretty",
                }}
              >
                {description}
              </p>

              {/* Link → Contact Us page */}
              <Link
                to={CONTACT_PATH}
                className="hwh-link mt-4 inline-flex items-center gap-1.5 font-['Manrope',sans-serif] text-[13px] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2D5DB1] min-[400px]:text-[13.5px] lg:mt-5 lg:text-[14px]"
                aria-label={`Learn more about ${title} – contact us`}
              >
                Learn more
                <svg
                  className="hwh-arrow h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="hwh-animate hwh-cta mt-8 flex flex-col items-center gap-3 text-center sm:mt-10 lg:mt-12">
          <p className="font-['Manrope',sans-serif] text-[14px] text-[#555] sm:text-[15px]">
            Not sure where to start? Let’s talk it through.
          </p>
          <a
            href="tel:+15404194387"
            className="hwh-btn inline-flex w-full items-center justify-center rounded-[30px] bg-[#2D5DB1] px-6 py-3 font-['Manrope',sans-serif] text-[15px] font-medium text-white hover:bg-[#234a8f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5DB1] focus-visible:ring-offset-2 sm:w-auto sm:text-base"
          >
            Schedule a Free Phone Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowWeHelp;