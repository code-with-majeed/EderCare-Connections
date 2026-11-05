// HowWeHelp.jsx
import React, { useEffect, useRef } from "react";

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

const services = [
  {
    title: "Advocacy",
    description:
      "We help ensure your loved one's needs, preferences, and dignity remain at the center of every decision.",
    Icon: AdvocacyIcon,
  },
  {
    title: "Care Coordination",
    description:
      "From healthcare providers to daily support, we help coordinate the moving pieces of care.",
    Icon: CareIcon,
  },
  {
    title: "Family Guidance",
    description:
      "Clear, professional guidance to help families make confident decisions with less stress.",
    Icon: FamilyIcon,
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
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Libre+Baskerville:wght@500;600;700&display=swap');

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

        .hwh-animate.hwh-card-1 { --base: 0.1s; animation-delay: 0.1s; }
        .hwh-animate.hwh-card-2 { --base: 0.25s; animation-delay: 0.25s; }
        .hwh-animate.hwh-card-3 { --base: 0.4s; animation-delay: 0.4s; }

        /* ---------- Card ---------- */
        .hwh-card {
          position: relative;
          overflow: hidden;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.5s ease;
        }

        .hwh-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.14) 50%, transparent 70%);
          transform: translateX(-120%);
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        .hwh-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(45, 93, 177, 0.35);
        }

        .hwh-card:hover::after {
          transform: translateX(120%);
        }

        .hwh-card:hover .hwh-icon {
          transform: scale(1.1) rotate(-5deg);
        }

        .hwh-icon {
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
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
        .hwh-card.hwh-visible p {
          animation: hwh-text 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
        .hwh-card.hwh-visible h3 { animation-delay: calc(var(--base, 0s) + 0.35s); }
        .hwh-card.hwh-visible p { animation-delay: calc(var(--base, 0s) + 0.45s); }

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

        @media (prefers-reduced-motion: reduce) {
          .hwh-animate,
          .hwh-animate.hwh-visible {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }
          .hwh-circle,
          .hwh-card.hwh-visible h3,
          .hwh-card.hwh-visible p,
          .hwh-card.hwh-visible .hwh-icon path,
          .hwh-card.hwh-visible .hwh-icon circle {
            animation: none !important;
          }
          .hwh-card,
          .hwh-icon,
          .hwh-card::after {
            transition: none;
          }
          .hwh-card:hover,
          .hwh-card:hover .hwh-icon {
            transform: none;
          }
        }
      `}</style>

      {/* Decorative blue circle (top-left) */}
      <div
        aria-hidden="true"
        className="hwh-circle pointer-events-none absolute -left-32 -top-32 h-[200px] w-[200px] rounded-full border-[3px] border-[#1E90E8] sm:-left-40 sm:-top-40 sm:h-[280px] sm:w-[280px] lg:-left-56 lg:-top-56 lg:h-[420px] lg:w-[420px]"
      />

      {/* Narrower main container */}
      <div className="relative mx-auto max-w-[1100px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Heading */}
        <div className="hwh-animate text-center">
          <p className="font-['Manrope',sans-serif] text-sm uppercase tracking-wide text-gray-800 sm:text-base md:text-lg">
            How We Help
          </p>
          <h2
            className="
              mx-auto mt-3 w-full whitespace-nowrap
              font-['Libre_Baskerville',serif] font-semibold capitalize text-[#252525]
              text-[length:clamp(18px,7vw,38px)] leading-[1.35]
              sm:mt-4
              md:whitespace-normal md:text-[32px] md:leading-[48px]
              lg:text-[38px] lg:leading-[60px]
            "
          >
            Guidance And Support
            <br className="md:hidden" />{" "}
            At Every Step
          </h2>
        </div>

        {/* Cards: 1 column on mobile, 3 equal-height compact columns from md up */}
        <div className="mx-auto mt-8 grid max-w-[340px] grid-cols-1 items-stretch gap-4 sm:mt-10 md:max-w-[760px] md:grid-cols-3 md:gap-4 lg:mt-12 lg:max-w-[900px] lg:gap-5">
          {services.map(({ title, description, Icon }, index) => (
            <article
              key={title}
              className={`hwh-animate hwh-card-${index + 1} hwh-card flex h-full w-full flex-col items-start justify-start rounded-[10px] bg-[#2D5DB1] p-4 text-left text-white shadow-lg shadow-blue-900/10 min-[400px]:p-5 lg:p-5`}
            >
              {/* Icon (left, same size on every card) */}
              <div
                className="hwh-icon h-11 w-11 shrink-0 min-[400px]:h-12 min-[400px]:w-12 lg:h-14 lg:w-14"
                style={{ aspectRatio: "1 / 1" }}
              >
                <Icon />
              </div>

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
                className="mt-2 w-full flex-1 text-left text-[13px] leading-snug min-[400px]:text-[14px] md:text-[13px] lg:text-[15px]"
                style={{
                  color: "#FFF",
                  fontFamily: "Manrope, sans-serif",
                  fontStyle: "normal",
                  fontWeight: 400,
                }}
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeHelp;