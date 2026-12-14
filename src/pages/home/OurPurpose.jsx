// import React, { useEffect, useRef } from "react";
// import old from "../../assets/Images/old-patient.jpg";
// import nurse from "../../assets/Images/nurse1.jpg";

// const OurPurpose = () => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("op-visible");
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     const elements = sectionRef.current?.querySelectorAll(".op-animate");
//     elements?.forEach((el) => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section ref={sectionRef} className="w-full overflow-hidden bg-white">
//       <style>{`
//         /* ---------- Entrance (default: rise + fade) ---------- */
//         .op-animate {
//           opacity: 0;
//         }

//         .op-animate.op-visible {
//           opacity: 1;
//           animation: op-rise 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
//         }

//         @keyframes op-rise {
//           from {
//             opacity: 0;
//             transform: translateY(36px);
//             filter: blur(4px);
//           }
//         }

//         /* Photos: curtain reveal + settle, then hover zoom */
//         .op-img {
//           transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
//                       box-shadow 0.5s ease;
//         }

//         .op-animate.op-img.op-visible {
//           animation: op-img-in 1.3s cubic-bezier(0.65, 0, 0.35, 1) backwards;
//         }

//         @keyframes op-img-in {
//           from {
//             opacity: 0;
//             transform: scale(1.08);
//             clip-path: inset(0 0 100% 0);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//             clip-path: inset(0 0 0 0);
//           }
//         }

//         .op-img:hover {
//           transform: scale(1.03);
//           box-shadow: 0 25px 50px -12px rgba(0,0,0,0.2);
//         }

//         /* Delays (animation-based) */
//         .op-animate.op-delay-1 { animation-delay: 0.05s; }
//         .op-animate.op-delay-2 { animation-delay: 0.15s; }
//         .op-animate.op-delay-3 { animation-delay: 0.3s; }
//         .op-animate.op-delay-4 { animation-delay: 0.4s; }
//         .op-animate.op-delay-5 { animation-delay: 0.5s; }

//         /* Heading block text cascade */
//         .op-animate.op-visible > p,
//         .op-animate.op-visible > h2 {
//           animation: op-text 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards;
//         }
//         .op-animate.op-visible > p:first-child { animation-delay: 0.3s; }
//         .op-animate.op-visible > h2 { animation-delay: 0.42s; }
//         .op-animate.op-visible > p:last-child { animation-delay: 0.56s; }

//         @keyframes op-text {
//           from {
//             opacity: 0;
//             transform: translateY(16px);
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .op-animate,
//           .op-animate.op-visible,
//           .op-animate.op-img.op-visible {
//             opacity: 1;
//             transform: none;
//             filter: none;
//             clip-path: none;
//             animation: none;
//           }
//           .op-animate.op-visible > p,
//           .op-animate.op-visible > h2 {
//             animation: none;
//           }
//           .op-img {
//             transition: none;
//           }
//           .op-img:hover {
//             transform: none;
//           }
//         }
//       `}</style>

//       {/* Our purpose */}
//       <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-24">
//         <div className="grid grid-cols-2 items-center gap-4 sm:gap-6 md:gap-8 lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-8 xl:gap-12">
//           {/* Left image */}
//           <img
//             src={old}
//             alt="Caregiver assisting a senior man by the window"
//             className="op-animate op-img order-2 aspect-[4/5] w-full rounded-md object-cover shadow-md sm:aspect-square md:mx-auto md:max-w-sm lg:order-none lg:aspect-auto lg:mx-0 lg:h-52 lg:w-40 lg:max-w-none lg:shrink-0 xl:h-64 xl:w-64"
//             loading="lazy"
//           />

//           {/* Text */}
//           <div className="op-animate op-delay-2 order-1 col-span-2 mx-auto w-full min-w-0 max-w-none text-center lg:order-none lg:col-span-1 lg:mx-0 lg:flex-1">
//             <p
//               className="text-center text-[20px] leading-[40px] sm:text-[22px] sm:leading-[48px] lg:text-[26px] lg:leading-[60px]"
//               style={{
//                 color: "#252525",
//                 textAlign: "center",
//                 fontFamily: "Manrope",
//                 fontStyle: "normal",
//                 fontWeight: 500,
//                 textTransform: "capitalize",
//               }}
//             >
//               Our Purpose
//             </p>

//             <h2
//               className="
//                 mt-2 w-full whitespace-nowrap
//                 text-[length:clamp(18px,6vw,38px)] leading-[1.3]
//                 sm:mt-4
//                 lg:whitespace-normal lg:text-[32px] lg:leading-[48px]
//                 xl:text-[38px] xl:leading-[60px]
//               "
//               style={{
//                 color: "#252525",
//                 fontFamily: '"Libre Baskerville", serif',
//                 fontStyle: "normal",
//                 fontWeight: 600,
//                 textTransform: "capitalize",
//               }}
//             >
//               Helping Seniors Age{" "}
//               <span className="text-[#A82A0E]">Well</span>
//             </h2>

//             <p className="mx-auto mt-4 max-w-xl font-['Manrope',sans-serif] text-[14px] leading-relaxed text-gray-700 min-[400px]:text-[15px] sm:mt-6 sm:text-base md:mt-8 md:max-w-2xl md:text-lg lg:max-w-none lg:leading-8">
//               ElderCare Connections has the expertise and resources to provide
//               personalized care plans that both preserve the dignity and
//               self-esteem of older adults while ensuring their safety and
//               comfort. Our mission is to improve the quality of life for seniors
//               while minimizing stress for those who care for them.
//             </p>
//           </div>

//           {/* Right image */}
//           <img
//             src={nurse}
//             alt="Caregiver with a senior woman in a wheelchair outdoors"
//             className="op-animate op-img op-delay-3 order-3 aspect-[4/5] w-full rounded-md object-cover shadow-md sm:aspect-square md:mx-auto md:max-w-sm lg:order-none lg:aspect-auto lg:mx-0 lg:h-64 lg:w-40 lg:max-w-none lg:shrink-0 xl:h-80 xl:w-64"
//             loading="lazy"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OurPurpose;

import React, { useEffect, useRef } from "react";
import old from "../../assets/Images/ameri11.jpg";
import nurse from "../../assets/Images/nurse1.jpg";

const OurPurpose = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("op-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".op-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full overflow-hidden bg-white">
      <style>{`
        /* ---------- Entrance (default: rise + fade) ---------- */
        .op-animate {
          opacity: 0;
        }

        .op-animate.op-visible {
          opacity: 1;
          animation: op-rise 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes op-rise {
          from {
            opacity: 0;
            transform: translateY(36px);
            filter: blur(4px);
          }
        }

        /* Photos: curtain reveal + settle, then hover zoom */
        .op-img {
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.5s ease;
        }

        .op-animate.op-img.op-visible {
          animation: op-img-in 1.3s cubic-bezier(0.65, 0, 0.35, 1) backwards;
        }

        @keyframes op-img-in {
          from {
            opacity: 0;
            transform: scale(1.08);
            clip-path: inset(0 0 100% 0);
          }
          to {
            opacity: 1;
            transform: scale(1);
            clip-path: inset(0 0 0 0);
          }
        }

        .op-img:hover {
          transform: scale(1.03);
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.2);
        }

        /* Delays (animation-based) */
        .op-animate.op-delay-1 { animation-delay: 0.05s; }
        .op-animate.op-delay-2 { animation-delay: 0.15s; }
        .op-animate.op-delay-3 { animation-delay: 0.3s; }
        .op-animate.op-delay-4 { animation-delay: 0.4s; }
        .op-animate.op-delay-5 { animation-delay: 0.5s; }

        /* Heading block text cascade */
        .op-animate.op-visible > p,
        .op-animate.op-visible > h2 {
          animation: op-text 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
        .op-animate.op-visible > p:first-child { animation-delay: 0.3s; }
        .op-animate.op-visible > h2 { animation-delay: 0.42s; }
        .op-animate.op-visible > p:last-child { animation-delay: 0.56s; }

        @keyframes op-text {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .op-animate,
          .op-animate.op-visible,
          .op-animate.op-img.op-visible {
            opacity: 1;
            transform: none;
            filter: none;
            clip-path: none;
            animation: none;
          }
          .op-animate.op-visible > p,
          .op-animate.op-visible > h2 {
            animation: none;
          }
          .op-img {
            transition: none;
          }
          .op-img:hover {
            transform: none;
          }
        }
      `}</style>

      {/* Our purpose */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-24">
        <div className="grid grid-cols-2 items-center gap-4 sm:gap-6 md:gap-8 lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-8 xl:gap-12">
          {/* Left image — top anchored so the head/hair is never cut */}
          <img
            src={old}
            alt="Caregiver assisting a senior man by the window"
            className="op-animate op-img order-2 aspect-[4/5] w-full rounded-md object-cover object-top shadow-md sm:aspect-[4/5] md:mx-auto md:max-w-sm lg:order-none lg:aspect-auto lg:mx-0 lg:h-64 lg:w-44 lg:max-w-none lg:shrink-0 xl:h-80 xl:w-64"
            loading="lazy"
          />

          {/* Text */}
          <div className="op-animate op-delay-2 order-1 col-span-2 mx-auto w-full min-w-0 max-w-none text-center lg:order-none lg:col-span-1 lg:mx-0 lg:flex-1">
            <p
              className="text-center text-[20px] leading-[40px] sm:text-[22px] sm:leading-[48px] lg:text-[26px] lg:leading-[60px]"
              style={{
                color: "#252525",
                textAlign: "center",
                fontFamily: "Manrope",
                fontStyle: "normal",
                fontWeight: 500,
                textTransform: "capitalize",
              }}
            >
              Our Purpose
            </p>

            <h2
              className="
                mt-2 w-full whitespace-nowrap
                text-[length:clamp(18px,6vw,38px)] leading-[1.3]
                sm:mt-4
                lg:whitespace-normal lg:text-[32px] lg:leading-[48px]
                xl:text-[38px] xl:leading-[60px]
              "
              style={{
                color: "#252525",
                fontFamily: '"Libre Baskerville", serif',
                fontStyle: "normal",
                fontWeight: 600,
                textTransform: "capitalize",
              }}
            >
              Helping Seniors Age{" "}
              <span className="text-[#A82A0E]">Well</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl font-['Manrope',sans-serif] text-[14px] leading-relaxed text-gray-700 min-[400px]:text-[15px] sm:mt-6 sm:text-base md:mt-8 md:max-w-2xl md:text-lg lg:max-w-none lg:leading-8">
              Whether you are planning for your own future or supporting
              someone you love, ElderCare Connections creates personalized
              care plans that protect dignity and self-esteem while keeping
              safety and comfort first. Our mission is to improve quality of
              life for older adults and ease the stress for the families and
              caregivers who support them.
            </p>
          </div>

          {/* Right image */}
          <img
            src={nurse}
            alt="Caregiver with a senior woman in a wheelchair outdoors"
            className="op-animate op-img op-delay-3 order-3 aspect-[4/5] w-full rounded-md object-cover shadow-md sm:aspect-square md:mx-auto md:max-w-sm lg:order-none lg:aspect-auto lg:mx-0 lg:h-64 lg:w-40 lg:max-w-none lg:shrink-0 xl:h-80 xl:w-64"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default OurPurpose;