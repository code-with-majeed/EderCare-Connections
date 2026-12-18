
import React, { useEffect, useRef } from "react";
import heroimg1 from "../../assets/Images/illustration1.webp"; // couple with sunflowers
import heroimg2 from "../../assets/Images/illustration2.webp"; // walking pair
import heroimg3 from "../../assets/Images/illustration3.webp"; // two women at desk

const Hero = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hero-visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const elements = sectionRef.current?.querySelectorAll(
      ".hero-animate, .hero-img-animate",
    );

    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative flex w-full flex-col overflow-hidden
        bg-gradient-to-br from-[#F1F4FA] via-[#F6F7FB] to-[#F8F8F4]
        font-['Manrope',sans-serif]
        -mt-14 pt-14
        sm:-mt-16 sm:pt-16
        md:min-h-[100svh]
        lg:-mt-[72px] lg:pt-[72px]
      "
    >
      {/* Soft drifting background light */}
      <div
        aria-hidden="true"
        className="hero-orb hero-orb-1 pointer-events-none absolute -left-24 top-10 h-[260px] w-[260px] rounded-full bg-[#93A8D5]/25 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="hero-orb hero-orb-2 pointer-events-none absolute -right-20 bottom-0 h-[300px] w-[300px] rounded-full bg-[#E8B9AE]/25 blur-3xl"
      />

      {/* SVG clip-path */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="hero-blob-clip" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.02 0.22
                C 0.02 0.10, 0.10 0.04, 0.17 0.04
                C 0.24 0.04, 0.29 0.08, 0.32 0.14
                C 0.40 0.26, 0.46 0.36, 0.52 0.44
                C 0.60 0.52, 0.70 0.56, 0.76 0.62
                C 0.80 0.66, 0.80 0.74, 0.78 0.80
                C 0.76 0.92, 0.68 0.99, 0.58 0.99
                L 0.08 0.99
                C 0.04 0.99, 0.02 0.97, 0.02 0.93
                L 0.02 0.22
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* Main content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 sm:py-10 md:flex-1 md:grid-cols-2 md:content-center md:gap-8 md:py-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10 lg:px-8 lg:py-6">
        {/* Text content */}
        <div className="w-full min-w-0 text-center md:mx-0 md:max-w-none md:text-left">
          {/* H1: visible immediately for better LCP */}
          <h1
            className="
              hero-heading w-full
              text-[clamp(24px,7.4vw,35px)] leading-[1.2]
              sm:text-[35px]
              md:text-[34px] md:leading-[1.25]
              lg:text-[min(32px,5.2vh)] lg:whitespace-nowrap
              xl:text-[min(40px,5.2vh)]
              2xl:text-[min(44px,5.2vh)]
            "
            style={{
              color: "#000",
              fontFamily: '"Libre Baskerville", serif',
              fontStyle: "normal",
              fontWeight: 600,
              textWrap: "pretty",
            }}
          >
            You don’t have to navigate aging
            <br className="hidden lg:block" /> and care decisions alone.
          </h1>

          <p
            className="
              hero-animate hero-animate-delay-2
              mt-4 w-full max-w-none
              font-['Manrope'] text-[14.5px] font-normal not-italic leading-[22px] text-black
              min-[400px]:text-[15px] min-[400px]:leading-[23px]
              sm:mt-5 sm:text-[16px] sm:leading-[25px]
              md:mx-0 md:mt-4 md:max-w-[650px]
            "
            style={{ textWrap: "pretty" }}
          >
            Whether you’re planning for your own future, worried about someone
            you love, or facing an unexpected change, ElderCare Connections
            helps you understand your options and put a plan into&nbsp;action.
          </p>

          <ul className="hero-animate hero-animate-delay-3 mt-5 flex w-full max-w-none flex-col gap-2 text-left font-['Manrope',sans-serif] text-[14px] leading-5 text-[#252525] sm:mt-6 sm:gap-2.5 sm:text-[15px] md:mx-0 md:mt-5 md:max-w-[650px]">
            {[
              "Care Management",
              "Hospital Crisis Intervention and Discharge Planning",
              "Healthcare Advocacy",
              "Long-Term Care Medicaid Assistance",
              "Help Finding and Coordinating Care",
            ].map((service) => (
              <li key={service} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-[1px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2D5CB0] text-white"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>

                <span className="font-medium leading-snug">{service}</span>
              </li>
            ))}
          </ul>

          {/* Service areas */}
          <div className="hero-animate hero-animate-delay-4 mt-5 w-full max-w-none text-left sm:mt-6 md:mx-0 md:mt-5 md:max-w-[650px]">
            <h2 className="font-['Manrope',sans-serif] text-sm font-semibold text-[#252525] sm:text-base">
              Our Service Areas
            </h2>

            <p className="mt-1 font-['Manrope',sans-serif] text-[13px] leading-[18px] text-[#252525] sm:text-sm sm:leading-5">
              Fredericksburg, Stafford, Spotsylvania, Caroline, and King George
            </p>
          </div>

          {/* Consultation button */}
          <div className="hero-animate hero-animate-delay-4 mt-5 flex flex-col items-center gap-3 sm:mt-6 sm:flex-row sm:flex-wrap md:mt-5 md:items-center">
            <a
              href="tel:+15404194387"
              className="
                hero-btn
                flex w-full items-center justify-center rounded-[30px]
                bg-[#2D5CB0] px-5 py-3
                font-['Manrope',sans-serif] text-center text-[15px] font-medium leading-normal text-white
                transition hover:bg-[#234a8f]
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] focus-visible:ring-offset-2
                sm:w-auto sm:text-base
              "
            >
              Schedule a Free Phone Consultation
            </a>
          </div>
        </div>

        {/* Illustration */}
        <div className="hero-img-animate flex min-w-0 justify-center md:justify-end">
          <div
            className="
              relative aspect-square w-full
              max-w-[280px] min-[400px]:max-w-[340px] sm:max-w-[400px]
              md:max-h-[calc(100svh-170px)] md:max-w-full
              lg:max-w-[420px] xl:max-w-[480px]
              overflow-hidden bg-transparent
            "
          >
            {/* Walking pair */}
            <div className="hero-float-img hero-float-1 absolute inset-0 z-10">
              <div className="hero-blob absolute inset-0">
                <img
                  src={heroimg2}
                  alt="Care manager walking with an older client"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            {/* Older couple */}
            <div className="hero-float-img hero-float-2 absolute right-[2%] top-[2%] z-20 aspect-square w-[44%] overflow-hidden rounded-full">
              <img
                src={heroimg1}
                alt="Happy older couple with flowers"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Advisor and client */}
            <div className="hero-float-img hero-float-3 absolute bottom-[4%] right-0 z-20 aspect-square w-[20%] overflow-hidden rounded-full">
              <img
                src={heroimg3}
                alt="Advisor reviewing a plan with a client"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Decorative yellow dot */}
            <div
              aria-hidden="true"
              className="hero-float-img hero-float-dot absolute right-[3%] top-[51%] z-20 aspect-square w-[11%] rounded-full bg-[#F2B91E]"
            />
          </div>
        </div>
      </div>

      <style>{`
        .hero-blob {
          clip-path: url(#hero-blob-clip);
          -webkit-clip-path: url(#hero-blob-clip);
        }

        /* ---------- Separate float per image ---------- */
        @keyframes hero-float-y-1 {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(0,-5px,0); }
        }

        @keyframes hero-float-y-2 {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(0,-7px,0); }
        }

        @keyframes hero-float-y-3 {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(0,-5px,0); }
        }

        @keyframes hero-float-y-dot {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(0,4px,0); }
        }

        .hero-float-img {
          will-change: transform;
        }

        .hero-float-1 {
          animation: hero-float-y-1 6s ease-in-out infinite;
        }

        .hero-float-2 {
          animation: hero-float-y-2 7.5s ease-in-out infinite 0.6s;
        }

        .hero-float-3 {
          animation: hero-float-y-3 5.5s ease-in-out infinite 1.2s;
        }

        .hero-float-dot {
          animation: hero-float-y-dot 4.5s ease-in-out infinite 0.3s;
        }

        /* ---------- Main heading: immediate visibility for LCP ---------- */
        .hero-heading {
          opacity: 1;
          animation: none;
          transform: none;
          filter: none;
        }

        /* ---------- Text entrance ---------- */
        .hero-animate {
          opacity: 0;
        }

        .hero-animate.hero-visible {
          opacity: 1;
          animation: hero-rise 1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes hero-rise {
          from {
            opacity: 0;
            transform: translate3d(0, 32px, 0);
            filter: blur(6px);
          }
        }

        .hero-animate.hero-animate-delay-1 {
          animation-delay: 0.1s;
        }

        .hero-animate.hero-animate-delay-2 {
          animation-delay: 0.3s;
        }

        .hero-animate.hero-animate-delay-3 {
          animation-delay: 0.5s;
        }

        .hero-animate.hero-animate-delay-4 {
          animation-delay: 0.7s;
        }

        /* ---------- Illustration entrance ---------- */
        .hero-img-animate {
          opacity: 0;
        }

        .hero-img-animate.hero-visible {
          opacity: 1;
          animation: hero-img-in 1.3s cubic-bezier(0.16, 1, 0.3, 1) 0.25s backwards;
        }

        @keyframes hero-img-in {
          from {
            opacity: 0;
            transform: translate3d(56px, 0, 0) scale(0.94);
            filter: blur(8px);
          }
        }

        /* ---------- Background orbs ---------- */
        .hero-orb-1 {
          animation: hero-drift-a 14s ease-in-out infinite;
        }

        .hero-orb-2 {
          animation: hero-drift-b 18s ease-in-out infinite;
        }

        @keyframes hero-drift-a {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(40px,24px); }
        }

        @keyframes hero-drift-b {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(-36px,-28px); }
        }

        /* ---------- Button ---------- */
        .hero-btn {
          position: relative;
          overflow: hidden;
          transition:
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            background-color 0.3s ease;
        }

        .hero-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.25) 0%,
            transparent 50%
          );
          transform: translateX(-100%);
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @media (hover: hover) and (pointer: fine) {
          .hero-btn:hover::before {
            transform: translateX(100%);
          }

          .hero-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 14px 30px -10px rgba(45, 92, 176, 0.55);
          }
        }

        .hero-btn:active {
          transform: translateY(0) scale(0.98);
          box-shadow: 0 6px 14px -8px rgba(45, 92, 176, 0.5);
        }

        /* ---------- Accessibility ---------- */
        @media (prefers-reduced-motion: reduce) {
          .hero-heading,
          .hero-animate,
          .hero-animate.hero-visible,
          .hero-img-animate,
          .hero-img-animate.hero-visible {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }

          .hero-orb,
          .hero-float-img {
            animation: none !important;
          }

          .hero-btn,
          .hero-btn::before {
            transition: none;
          }

          .hero-btn:hover,
          .hero-btn:active {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
