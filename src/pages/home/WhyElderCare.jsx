import React, { useEffect, useRef } from "react";
import whyImage from "../../assets/Images/ellipse.jpg";

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="h-5 w-5 shrink-0 text-[#E5576F] sm:h-6 sm:w-6"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M7.5 12.5l3 3 6-6.5" />
  </svg>
);

const points = [
  "Personalized care planning",
  "Professional advocacy and coordination",
  "Support for seniors and their families",
];

const WhyElderCare = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("wec-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".wec-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#F1F5FB] via-[#F7F9FC] to-[#FBEFEA]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Libre+Baskerville:wght@500;600;700&display=swap');

        /* ---------- Entrance ---------- */
        .wec-animate {
          opacity: 0;
        }

        .wec-animate.wec-visible {
          opacity: 1;
          animation: wec-rise 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes wec-rise {
          from {
            opacity: 0;
            transform: translateY(34px);
            filter: blur(4px);
          }
        }

        .wec-animate.wec-delay-1 { animation-delay: 0.1s; }
        .wec-animate.wec-delay-2 { animation-delay: 0.2s; }
        .wec-animate.wec-delay-3 { animation-delay: 0.3s; }
        .wec-animate.wec-delay-4 { animation-delay: 0.4s; }
        .wec-animate.wec-delay-5 { animation-delay: 0.5s; }
        .wec-animate.wec-delay-6 { animation-delay: 0.6s; }

        /* ---------- Image block ---------- */
        .wec-img {
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .wec-animate.wec-img.wec-visible {
          animation: wec-img-in 1.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes wec-img-in {
          from {
            opacity: 0;
            transform: translateX(-40px) scale(0.95);
            filter: blur(6px);
          }
        }

        .wec-img.wec-visible:hover {
          transform: scale(1.03);
        }

        /* Photo settles in slightly after the container */
        .wec-img.wec-visible img {
          animation: wec-photo-in 1.3s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards;
        }

        @keyframes wec-photo-in {
          from {
            opacity: 0;
            transform: scale(1.1);
          }
        }

        /* Yellow shape slides in, then floats */
        .wec-img.wec-visible .wec-yellow-shape {
          animation:
            wec-shape-in 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards,
            wec-float 6s ease-in-out 1.1s infinite;
        }

        @keyframes wec-shape-in {
          from {
            opacity: 0;
            transform: translate(28px, -28px) scale(0.85);
          }
        }

        @keyframes wec-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        /* ---------- Checklist ---------- */
        .wec-check {
          display: inline-flex;
          transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .wec-list-item:hover .wec-check {
          transform: scale(1.15) rotate(-10deg);
        }

        .wec-list-item {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .wec-list-item:hover {
          transform: translateX(4px);
        }

        /* Check marks draw themselves in */
        .wec-list-item.wec-visible .wec-check svg circle,
        .wec-list-item.wec-visible .wec-check svg path {
          stroke-dasharray: 70;
          animation: wec-draw 1s cubic-bezier(0.65, 0, 0.35, 1) 0.35s backwards;
        }

        @keyframes wec-draw {
          from { stroke-dashoffset: 70; }
          to { stroke-dashoffset: 0; }
        }

        /* ---------- Button ---------- */
        .wec-btn {
          position: relative;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      background-color 0.3s ease;
        }

        .wec-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%);
          transform: translateX(-100%);
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .wec-btn:hover::before {
          transform: translateX(100%);
        }

        .wec-btn.wec-visible:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 30px -10px rgba(168, 35, 14, 0.5);
        }

        .wec-btn.wec-visible:active {
          transform: translateY(0) scale(0.98);
        }

        @media (prefers-reduced-motion: reduce) {
          .wec-animate,
          .wec-animate.wec-visible,
          .wec-animate.wec-img.wec-visible {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }
          .wec-img.wec-visible img,
          .wec-img.wec-visible .wec-yellow-shape,
          .wec-list-item.wec-visible .wec-check svg circle,
          .wec-list-item.wec-visible .wec-check svg path {
            animation: none;
          }
          .wec-img,
          .wec-check,
          .wec-list-item,
          .wec-btn,
          .wec-btn::before {
            transition: none;
          }
          .wec-img.wec-visible:hover,
          .wec-list-item:hover,
          .wec-list-item:hover .wec-check,
          .wec-btn.wec-visible:hover,
          .wec-btn.wec-visible:active {
            transform: none;
          }
        }
      `}</style>

      {/* Clip path for the photo blob (pointed bottom-left tip) */}
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="whyPhotoClip" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0 C0.78,0 1,0.2 1,0.5 C1,0.8 0.85,1 0.62,1 C0.42,1 0.22,0.94 0.08,0.84 C0.07,0.72 0,0.62 0,0.45 C0,0.18 0.25,0 0.5,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        {/* Image with yellow shape */}
        <div className="wec-animate wec-img relative mx-auto aspect-[8/7] w-full max-w-[300px] min-[400px]:max-w-[360px] sm:max-w-[420px] lg:max-w-[460px]">
          {/* Yellow shape (sharp bottom-right corner) */}
          <div
            aria-hidden="true"
            className="wec-yellow-shape absolute right-0 top-0 h-full w-[80%] bg-[#FFC90E]"
            style={{ borderRadius: "50% 50% 0 50%" }}
          />
          {/* Photo (blob with pointed bottom-left tip) - anchored to the top so nothing is cut off */}
          <img
            src={whyImage}
            alt="Caregiver assisting a senior in a wheelchair"
            className="absolute left-0 top-0 h-[88%] w-[90%] object-cover object-top"
            style={{ clipPath: "url(#whyPhotoClip)" }}
          />
        </div>

        {/* Content */}
        <div
          className="mx-auto flex w-full min-w-0 max-w-xl flex-col items-center text-center lg:mx-0 lg:max-w-none lg:items-start lg:text-left"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          <p
            className="
              wec-animate wec-delay-1
              text-[15px] leading-[22px] min-[400px]:text-[17px]
              sm:text-[20px] lg:text-[22px]
            "
            style={{
              color: "#252525",
              fontFamily: "Manrope, sans-serif",
              fontStyle: "normal",
              fontWeight: 500,
              textTransform: "uppercase",
            }}
          >
            Why ElderCare Connections
          </p>

          <h2
            className="
              wec-animate wec-delay-2 mt-2
              text-[22px] leading-[30px]
              min-[400px]:text-[25px] min-[400px]:leading-[34px]
              sm:text-[28px] sm:leading-[38px]
              lg:text-[30px] lg:leading-[40px]
            "
            style={{
              color: "#252525",
              fontFamily: '"Libre Baskerville", serif',
              fontStyle: "normal",
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            You Don't Have To Navigate Aging Alone
          </h2>

          <p
            className="
              wec-animate wec-delay-3 mt-4 w-full max-w-xl
              text-[14px] leading-[22px]
              sm:mt-6 sm:text-[16px] sm:leading-[24px]
              lg:leading-[20px]
            "
            style={{
              color: "#252525",
              fontFamily: "Manrope, sans-serif",
              fontStyle: "normal",
              fontWeight: 400,
              textTransform: "capitalize",
            }}
          >
            The Challenges Of Aging Can Feel Overwhelming—For Seniors And The
            People Who Care For Them. We Bring Experience, Local Knowledge, And
            A Thoughtful Approach To Help Families Understand Their Options And
            Move Forward With Confidence.
          </p>

          <ul className="mt-5 flex w-full flex-col items-center gap-3 sm:mt-6 lg:items-start">
            {points.map((point, index) => (
              <li
                key={point}
                className={`wec-animate wec-delay-${index + 4} wec-list-item flex items-center justify-center gap-3 text-left lg:justify-start text-[14px] leading-[20px] sm:text-[16px]`}
                style={{
                  color: "#252525",
                  fontFamily: "Manrope, sans-serif",
                  fontStyle: "normal",
                  fontWeight: 400,
                  textTransform: "capitalize",
                }}
              >
                <span className="wec-check">
                  <CheckIcon />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <a
            href="tel:5404194387"
            className="wec-animate wec-delay-6 wec-btn mt-6 rounded-full bg-[#A8230E] px-6 py-3 text-sm font-medium text-white shadow-md transition-colors duration-300 hover:bg-[#8C1D0B] sm:mt-8 sm:px-7"
          >
            Free Phone Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyElderCare;