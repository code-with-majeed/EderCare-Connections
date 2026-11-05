import React from "react";
import useInView from "../../hooks/useInView";

// Replace these with your real logo files
import partnersInAging from "../../assets/Images/agine.png";
import alzheimers from "../../assets/Images/alzheimer.png";
import agingLifeCare from "../../assets/Images/partners.png";
import badge from "../../assets/Images/CCM.png";
import asa from "../../assets/Images/ASA.png";

const logos = [
  { src: partnersInAging, alt: "Partners in Aging" },
  { src: alzheimers, alt: "Alzheimer's Association" },
  { src: agingLifeCare, alt: "Aging Life Care Association Member" },
  { src: badge, alt: "Certified Care Manager badge" },
  { src: asa, alt: "American Society on Aging" },
];

const TrustedBy = ({ title = "Trusted By Hundreds" }) => {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="w-full overflow-hidden bg-white py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <h2
            className={`font-['Manrope'] text-[24px] font-semibold capitalize leading-[32px] text-[#252525] transition-all duration-700 ease-out motion-reduce:transition-none sm:text-[28px] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
          >
            {title}
          </h2>

          {/* Animated underline */}
          <span
            aria-hidden="true"
            className={`mx-auto mt-3 block h-[3px] rounded-full bg-[#2D5CB0] transition-all duration-700 ease-out motion-reduce:transition-none ${
              inView ? "w-16 opacity-100" : "w-0 opacity-0"
            }`}
            style={{ transitionDelay: inView ? "250ms" : "0ms" }}
          />
        </div>

        {/* Logos */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-10 md:mt-10 md:flex-nowrap md:justify-between md:gap-x-6 lg:px-[6%]">
          {logos.map((logo, index) => (
            // Outer: staggered reveal  |  Inner: hover effects
            <div
              key={logo.alt}
              className={`transform-gpu transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                inView
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-6 scale-90 opacity-0"
              }`}
              style={{ transitionDelay: inView ? `${300 + index * 120}ms` : "0ms" }}
            >
              <div className="flex h-[56px] items-center justify-center opacity-90 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:opacity-100 motion-reduce:transform-none sm:h-[72px]">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-full w-auto max-w-[120px] object-contain sm:max-w-[150px] lg:max-w-[170px]"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;