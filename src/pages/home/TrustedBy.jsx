import React, { useEffect, useRef } from "react";
import part1 from "../../assets/Images/partners.png";
import part2 from "../../assets/Images/alzheimer.png";
import part3 from "../../assets/Images/agine.png";
import part4 from "../../assets/Images/CCM.png";
import part5 from "../../assets/Images/ASA.png";

const partners = [
  { name: "Partners in Aging", src: part1 },
  { name: "Alzheimer's Association", src: part2 },
  { name: "Aging Life Care Association Member", src: part3 },
  { name: "CCM Certified", src: part4 },
  { name: "American Society on Aging", src: part5 },
];

const TrustedBy = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("tb-visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const elements = sectionRef.current?.querySelectorAll(".tb-animate");
    elements?.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white"
      aria-labelledby="trusted-by-heading"
    >
      <style>{`
        .tb-animate {
          opacity: 0;
        }

        .tb-animate.tb-visible {
          opacity: 1;
          animation: tb-rise 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes tb-rise {
          from {
            opacity: 0;
            transform: translateY(36px);
            filter: blur(4px);
          }
        }

        .tb-logo {
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
                      filter 0.5s ease;
        }

        .tb-logo.tb-visible {
          animation: tb-logo-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes tb-logo-in {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.9);
          }
        }

        .tb-logo:hover {
          transform: scale(1.1);
          filter: brightness(1.1);
        }

        .tb-delay-1 { animation-delay: 0.05s; }
        .tb-delay-2 { animation-delay: 0.15s; }
        .tb-delay-3 { animation-delay: 0.3s; }
        .tb-delay-4 { animation-delay: 0.4s; }
        .tb-delay-5 { animation-delay: 0.5s; }

        @media (prefers-reduced-motion: reduce) {
          .tb-animate,
          .tb-animate.tb-visible,
          .tb-logo.tb-visible {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }

          .tb-logo,
          .tb-logo:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <h2
          id="trusted-by-heading"
          className="tb-animate self-stretch text-center font-['Manrope',sans-serif] text-xl font-semibold capitalize leading-7 text-[#252525] min-[400px]:text-2xl sm:text-[28px]"
        >
          Trusted By Hundreds
        </h2>

        <div className="mx-auto mt-5 flex min-h-[82px] w-full max-w-[934px] flex-wrap items-center justify-center gap-x-5 gap-y-4 font-['Manrope',sans-serif] sm:gap-x-10 md:gap-x-12 lg:flex-nowrap lg:gap-[70px]">
          {partners.map((partner, index) => (
            <img
              key={partner.name}
              src={partner.src}
              alt={partner.name}
              className={`tb-animate tb-logo tb-delay-${index + 1} h-7 w-auto max-w-[40%] object-contain min-[400px]:h-8 sm:h-10 sm:max-w-none lg:h-12`}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
