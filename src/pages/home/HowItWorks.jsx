import React, { useEffect, useRef } from "react";

const svgClass = "h-[125px] w-auto min-[400px]:h-[140px] sm:h-[150px]";

/* 01 — Two people talking at a table */
const TalkIllustration = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 220 150"
    className={svgClass}
    role="img"
    aria-label="Two people talking at a table"
  >
    <rect x="6" y="138" width="208" height="4" rx="2" fill="#9B9B9B" />
    <rect x="38" y="62" width="14" height="40" rx="5" fill="#F2B01E" transform="rotate(-8 45 82)" />
    <rect x="44" y="94" width="40" height="6" rx="3" fill="#F2B01E" />
    <path d="M52 100 L48 138 M78 100 L84 138" stroke="#D7D7D7" strokeWidth="3" strokeLinecap="round" />
    <rect x="168" y="62" width="14" height="40" rx="5" fill="#C9D43A" transform="rotate(8 175 82)" />
    <rect x="138" y="94" width="40" height="6" rx="3" fill="#C9D43A" />
    <path d="M144 100 L140 138 M172 100 L178 138" stroke="#D7D7D7" strokeWidth="3" strokeLinecap="round" />
    <rect x="62" y="82" width="44" height="11" rx="4" fill="#2B2B3A" />
    <rect x="100" y="86" width="10" height="50" rx="4" fill="#2B2B3A" />
    <ellipse cx="108" cy="137" rx="10" ry="3.5" fill="#8A4B24" />
    <path d="M58 52 Q58 44 70 44 L86 44 Q96 44 96 54 L96 84 L58 84 Z" fill="#A9A22A" />
    <circle cx="82" cy="30" r="11" fill="#F1B48C" />
    <circle cx="94" cy="33" r="2.5" fill="#F1B48C" />
    <path d="M71 28 Q72 16 84 17 Q94 18 93 28 Q86 22 78 26 Q74 28 71 28 Z" fill="#7A3E1E" />
    <rect x="122" y="82" width="44" height="11" rx="4" fill="#2B2B3A" />
    <rect x="118" y="86" width="10" height="50" rx="4" fill="#2B2B3A" />
    <ellipse cx="119" cy="137" rx="10" ry="3.5" fill="#E88A2D" />
    <path d="M140 54 Q140 44 152 44 L166 44 Q176 44 176 54 L176 84 L142 84 Z" fill="#8F1D2C" />
    <ellipse cx="170" cy="30" rx="7" ry="12" fill="#D9762A" />
    <circle cx="156" cy="30" r="11" fill="#F4C09C" />
    <path d="M144 30 Q143 14 158 15 Q172 16 168 34 Q166 24 156 22 Q148 24 144 30 Z" fill="#D9762A" />
    <rect x="2" y="70" width="216" height="5" rx="2" fill="#EDEDED" stroke="#D5D5D5" />
    <rect x="14" y="75" width="8" height="63" fill="#DADADA" />
    <rect x="198" y="75" width="8" height="63" fill="#DADADA" />
    <rect x="124" y="61" width="9" height="9" rx="1.5" fill="#A8672F" />
    <path d="M88 54 L104 66" stroke="#A9A22A" strokeWidth="7" strokeLinecap="round" />
    <circle cx="108" cy="68" r="3.5" fill="#F1B48C" />
    <path d="M148 58 L134 62 L126 52" stroke="#8F1D2C" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="125" cy="49" r="3.5" fill="#F4C09C" />
  </svg>
);

/* 02 — Person presenting a checklist board */
const PlanIllustration = () => {
  const rows = [
    { y: 24, color: "#E24B4B" },
    { y: 42, color: "#5DA9E9" },
    { y: 60, color: "#5DA9E9" },
    { y: 78, color: "#5DA9E9" },
    { y: 96, color: "#5DA9E9" },
  ];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 170 150"
      className={svgClass}
      role="img"
      aria-label="Person presenting a checklist board"
    >
      <path d="M86 120 L82 146 M134 120 L138 146" stroke="#BDB2AB" strokeWidth="3" strokeLinecap="round" />
      <rect x="58" y="8" width="104" height="112" rx="7" fill="#FFFFFF" stroke="#C9BDB4" strokeWidth="3" />
      <rect x="96" y="2" width="28" height="8" rx="2" fill="#7B7B7B" />
      {rows.map(({ y, color }) => (
        <g key={y}>
          <rect x="68" y={y} width="10" height="10" rx="2" fill={color} />
          <rect x="84" y={y + 1} width="62" height="3" rx="1.5" fill="#D9D9D9" />
          <rect x="84" y={y + 6} width="48" height="3" rx="1.5" fill="#D9D9D9" />
        </g>
      ))}
      <path
        d="M6 10 h20 a3 3 0 0 1 3 3 v10 a3 3 0 0 1 -3 3 h-12 l-6 5 v-5 h-2 a3 3 0 0 1 -3 -3 v-10 a3 3 0 0 1 3 -3 z"
        fill="#F7C14B"
      />
      <rect x="26" y="100" width="11" height="41" rx="4" fill="#1F2340" />
      <rect x="38" y="100" width="11" height="41" rx="4" fill="#1F2340" />
      <ellipse cx="31" cy="143" rx="8" ry="3.5" fill="#C9CDD4" />
      <ellipse cx="45" cy="143" rx="8" ry="3.5" fill="#C9CDD4" />
      <path d="M20 66 Q20 60 30 60 L42 60 Q50 60 50 68 L48 102 L24 102 Z" fill="#D6453D" />
      <circle cx="34" cy="52" r="9" fill="#E8A57C" />
      <path d="M25 50 Q26 40 36 41 Q44 42 43 50 Q38 46 25 50 Z" fill="#2A2A35" />
      <path d="M24 68 L14 88 L26 92" stroke="#D6453D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="10" y="84" width="20" height="14" rx="2" fill="#5B5555" transform="rotate(-15 20 91)" />
      <path d="M46 70 L62 84 L72 80" stroke="#D6453D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="74" cy="79" r="3.5" fill="#E8A57C" />
    </svg>
  );
};

/* 03 — Caregiver with a senior in a wheelchair */
const JourneyIllustration = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 140 160"
    className={svgClass}
    role="img"
    aria-label="Caregiver with a senior in a wheelchair"
  >
    <rect x="26" y="86" width="11" height="52" rx="4" fill="#3F6E7A" />
    <rect x="38" y="86" width="11" height="52" rx="4" fill="#3F6E7A" />
    <ellipse cx="31" cy="140" rx="8" ry="3.5" fill="#B9C0C4" />
    <ellipse cx="45" cy="140" rx="8" ry="3.5" fill="#B9C0C4" />
    <path d="M22 40 Q22 33 32 33 L44 33 Q52 33 52 41 L50 88 L24 88 Z" fill="#5B9AA8" />
    <circle cx="30" cy="11" r="5" fill="#7A4A2A" />
    <circle cx="36" cy="24" r="10" fill="#F0C2A0" />
    <path d="M26 24 Q26 11 38 11 Q48 12 46 24 Q42 18 34 18 Q28 20 26 24 Z" fill="#7A4A2A" />
    <path d="M26 44 L24 70" stroke="#5B9AA8" strokeWidth="8" strokeLinecap="round" />
    <path d="M46 46 L66 58 L80 60" stroke="#5B9AA8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="82" cy="60" r="3.5" fill="#F0C2A0" />
    <path d="M118 62 L118 110 M118 62 L124 60 M118 110 L88 110 M88 110 L84 136" stroke="#3A3A3A" strokeWidth="4" strokeLinecap="round" fill="none" />
    <circle cx="82" cy="146" r="7" fill="none" stroke="#3A3A3A" strokeWidth="3" />
    <path d="M98 66 Q98 56 108 56 L116 56 Q120 56 120 64 L120 108 L100 108 Z" fill="#C98B5B" />
    <circle cx="113" cy="33" r="5" fill="#CFCFCF" />
    <circle cx="104" cy="44" r="9" fill="#E8B896" />
    <path d="M96 42 Q96 32 106 32 Q114 33 113 44 Q108 38 96 42 Z" fill="#CFCFCF" />
    <path d="M102 70 L92 82 L86 66" stroke="#C98B5B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="85" cy="63" r="3" fill="#E8B896" />
    <path d="M86 108 L122 108 L122 124 L90 124 Q84 118 86 108 Z" fill="#7C9A62" />
    <path d="M94 108 V124 M104 108 V124 M114 108 V124 M86 116 H122" stroke="#5E7A48" strokeWidth="1.2" />
    <ellipse cx="86" cy="130" rx="7" ry="3" fill="#8A8A8A" />
    <circle cx="108" cy="124" r="22" fill="none" stroke="#3A3A3A" strokeWidth="3" />
    <circle cx="108" cy="124" r="17" fill="none" stroke="#8A8A8A" strokeWidth="1" />
    <circle cx="108" cy="124" r="2.5" fill="#3A3A3A" />
  </svg>
);

/* Each description is split into two lines (used from md up) */
const steps = [
  {
    number: "01",
    title: "Let's Talk",
    descriptionLines: [
      "We Start By Understanding Your Concerns,",
      "Priorities, And Current Situation.",
    ],
    Illustration: TalkIllustration,
    numberColor: "text-[#F5B800]",
    imageLeft: false,
  },
  {
    number: "02",
    title: "Create A Personalized Plan",
    descriptionLines: [
      "We Assess Your Needs And Identify",
      "Thoughtful, Practical Solutions.",
    ],
    Illustration: PlanIllustration,
    numberColor: "text-[#B3260E]",
    imageLeft: true,
  },
  {
    number: "03",
    title: "Navigate The Journey Together",
    descriptionLines: [
      "We Advocate, Coordinate, And",
      "Adjust The Plan As Needs Evolve.",
    ],
    Illustration: JourneyIllustration,
    numberColor: "text-[#5B3A8C]",
    imageLeft: false,
  },
];

const HowItWorks = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hiw-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".hiw-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full overflow-hidden bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Libre+Baskerville:wght@500;600;700&display=swap');

        /* ---------- Entrance ---------- */
        .hiw-animate {
          opacity: 0;
        }

        .hiw-animate.hiw-visible {
          opacity: 1;
          animation: hiw-rise 1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes hiw-rise {
          from {
            opacity: 0;
            transform: translateY(44px);
            filter: blur(4px);
          }
        }

        .hiw-animate.hiw-step-1 { animation-delay: 0.15s; }
        .hiw-animate.hiw-step-2 { animation-delay: 0.3s; }
        .hiw-animate.hiw-step-3 { animation-delay: 0.45s; }

        /* ---------- Step number ---------- */
        .hiw-number {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.4s ease;
        }

        .hiw-step.hiw-visible .hiw-number {
          animation: hiw-pop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        }
        .hiw-step-1.hiw-visible .hiw-number { animation-delay: 0.45s; }
        .hiw-step-2.hiw-visible .hiw-number { animation-delay: 0.6s; }
        .hiw-step-3.hiw-visible .hiw-number { animation-delay: 0.75s; }

        @keyframes hiw-pop {
          from {
            opacity: 0;
            transform: scale(0.4);
          }
        }

        .hiw-step:hover .hiw-number {
          transform: scale(1.15);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }

        /* ---------- Text ---------- */
        .hiw-step.hiw-visible h3,
        .hiw-step.hiw-visible p {
          animation: hiw-text 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
        .hiw-step-1.hiw-visible h3 { animation-delay: 0.35s; }
        .hiw-step-1.hiw-visible p { animation-delay: 0.45s; }
        .hiw-step-2.hiw-visible h3 { animation-delay: 0.5s; }
        .hiw-step-2.hiw-visible p { animation-delay: 0.6s; }
        .hiw-step-3.hiw-visible h3 { animation-delay: 0.65s; }
        .hiw-step-3.hiw-visible p { animation-delay: 0.75s; }

        @keyframes hiw-text {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
        }

        /* ---------- Illustration ---------- */
        .hiw-illustration {
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hiw-step.hiw-visible .hiw-illustration svg {
          animation: hiw-illus-in 1.1s cubic-bezier(0.16, 1, 0.3, 1) backwards,
                     hiw-bob 7s ease-in-out 1.4s infinite;
        }
        .hiw-step-1.hiw-visible .hiw-illustration svg { animation-delay: 0.4s, 1.4s; }
        .hiw-step-2.hiw-visible .hiw-illustration svg { animation-delay: 0.55s, 1.9s; }
        .hiw-step-3.hiw-visible .hiw-illustration svg { animation-delay: 0.7s, 2.4s; }

        @keyframes hiw-illus-in {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.92);
          }
        }

        @keyframes hiw-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .hiw-step:hover .hiw-illustration {
          transform: translateY(-8px) scale(1.03);
        }

        /* ---------- Connector ---------- */
        .hiw-connector {
          animation: hiw-fade 1.4s ease 0.3s backwards;
        }

        @keyframes hiw-fade {
          from { opacity: 0; }
        }

        .hiw-dash {
          stroke-dasharray: 5 5;
          animation: hiw-dash-move 30s linear infinite;
        }

        @keyframes hiw-dash-move {
          to { stroke-dashoffset: -500; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hiw-animate,
          .hiw-animate.hiw-visible {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }
          .hiw-step.hiw-visible .hiw-number,
          .hiw-step.hiw-visible h3,
          .hiw-step.hiw-visible p,
          .hiw-step.hiw-visible .hiw-illustration svg,
          .hiw-connector,
          .hiw-dash {
            animation: none !important;
          }
          .hiw-number,
          .hiw-illustration {
            transition: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Heading */}
        <div className="hiw-animate text-center">
          <p
            className="
              text-center text-[18px] leading-[40px]
              sm:text-[22px] sm:leading-[48px]
              lg:text-[26px] lg:leading-[60px]
            "
            style={{
              color: "#252525",
              textAlign: "center",
              fontFamily: "Manrope, sans-serif",
              fontStyle: "normal",
              fontWeight: 500,
              textTransform: "uppercase",
            }}
          >
            How It Works
          </p>
          <h2
            className="
              mt-1 w-full whitespace-nowrap
              text-[length:clamp(20px,7.5vw,38px)] leading-[1.3]
              sm:mt-4
              md:leading-[60px]
            "
            style={{
              color: "#252525",
              fontFamily: '"Libre Baskerville", serif',
              fontStyle: "normal",
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            A Clear Path Forward
          </h2>
        </div>

        {/* Steps */}
        <div className="relative mx-auto mt-8 flex w-full max-w-md flex-col gap-10 sm:mt-12 sm:gap-12 md:mt-14 md:h-[570px] md:w-[720px] md:max-w-none md:gap-0">
          {/* Dashed connector (desktop only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 720 570"
            fill="none"
            className="hiw-connector pointer-events-none absolute left-0 top-0 hidden h-[570px] w-[720px] md:block"
          >
            <path
              d="M16 82 V170 Q16 195 41 195 H351 Q376 195 376 220 V360 Q376 385 351 385 H41 Q16 385 16 410 V428"
              stroke="#6B7280"
              strokeWidth="1"
              className="hiw-dash"
              strokeLinecap="round"
            />
          </svg>

          {steps.map(
            (
              { number, title, descriptionLines, Illustration, numberColor, imageLeft },
              index
            ) => (
              <div
                key={number}
                className={`hiw-animate hiw-step hiw-step-${index + 1} grid grid-cols-1 items-center gap-5 sm:gap-6 md:h-[190px] md:grid-cols-2 md:gap-0`}
              >
                {/* Text */}
                <div className={imageLeft ? "md:order-2" : "md:order-1"}>
                  <div className="relative mx-auto max-w-[340px] pl-[46px] sm:max-w-[420px] sm:pl-[50px] md:mx-0 md:max-w-none">
                    {/* Number */}
                    <span
                      className={`hiw-number absolute left-0 top-0 z-10 flex h-9 w-[32px] items-center justify-center rounded-full bg-white font-serif text-[22px] leading-none shadow-[0_0_14px_rgba(0,0,0,0.08)] sm:text-[26px] ${numberColor}`}
                    >
                      {number}
                    </span>
                    <h3
                      className="
                        text-[20px] leading-9
                        min-[400px]:text-[22px]
                        sm:text-[26px] sm:leading-10
                        md:whitespace-nowrap md:text-[24px] md:leading-[60px]
                      "
                      style={{
                        color: "#252525",
                        fontFamily: '"Libre Baskerville", serif',
                        fontStyle: "normal",
                        fontWeight: 600,
                        textTransform: "capitalize",
                      }}
                    >
                      {title}
                    </h3>
                    <p
                      className="
                        mt-2 text-[15px] leading-[26px]
                        min-[400px]:text-[16px] min-[400px]:leading-[28px]
                        sm:text-[18px] sm:leading-[30px]
                        md:max-w-none md:whitespace-nowrap md:text-[15px] md:leading-[28px]
                        lg:text-[16px]
                      "
                      style={{
                        color: "#252525",
                        fontFamily: "Manrope, sans-serif",
                        fontStyle: "normal",
                        fontWeight: 400,
                        textTransform: "capitalize",
                      }}
                    >
                      {descriptionLines[0]}
                      <br className="hidden md:block" />{" "}
                      {descriptionLines[1]}
                    </p>
                  </div>
                </div>

                {/* Illustration (SVG) */}
                <div
                  className={`hiw-illustration flex justify-center ${
                    imageLeft
                      ? "md:order-1 md:justify-start md:pl-2"
                      : "md:order-2"
                  }`}
                >
                  <Illustration />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;