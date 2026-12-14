import React from "react";
import heroimg1 from "../../assets/Images/team1.jpg";
import heroimg2 from "../../assets/Images/image1.jpg";

// Scoped keyframes (no tailwind.config changes needed)
const animationStyles = `
  @keyframes th-fade-up {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes th-pop-in {
    from { opacity: 0; transform: scale(0.6); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes th-grow {
    from { width: 0; opacity: 0; }
    to   { width: 4rem; opacity: 1; }
  }
  @keyframes th-float {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
  }
  @keyframes th-float-alt {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(8px); }
  }
  @keyframes th-pulse {
    0%, 100% { transform: scale(1);    opacity: 1; }
    50%      { transform: scale(1.18); opacity: 0.85; }
  }

  .th-fade-up { opacity: 0; animation: th-fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .th-pop-in  { opacity: 0; animation: th-pop-in 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
  .th-grow    { width: 0; opacity: 0; animation: th-grow 0.8s ease-out 0.55s forwards; }
  .th-float     { animation: th-float 6s ease-in-out infinite; }
  .th-float-alt { animation: th-float-alt 7s ease-in-out infinite; }
  .th-pulse     { animation: th-pulse 3s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .th-fade-up, .th-pop-in, .th-grow {
      animation: none !important; opacity: 1 !important; transform: none !important; width: 4rem;
    }
    .th-float, .th-float-alt, .th-pulse { animation: none !important; }
  }
`;

const TeamHero = ({
  title = "Our Care Team",
  description = "Compassionate, experienced, and dedicated to providing personalized support at every step of your journey.",
  mainImage = heroimg2,
  secondaryImage = heroimg1,
}) => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50">
      <style>{animationStyles}</style>

      {/* Soft decorative blobs */}
      <div
        aria-hidden="true"
        className="th-float-alt pointer-events-none absolute -left-16 top-10 h-48 w-48 rounded-full bg-yellow-200/30 blur-3xl sm:h-64 sm:w-64"
      />
      <div
        aria-hidden="true"
        className="th-float pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl sm:h-72 sm:w-72"
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col-reverse items-center gap-10 px-5 py-10 sm:px-6 md:flex-row md:justify-between md:gap-12 md:px-10 md:py-12 lg:px-[4%] lg:py-16 xl:pr-[8%]">
        {/* Text content */}
        <div className="w-full text-center md:max-w-[540px] md:text-left">
          <h2
            className="th-fade-up font-['Libre_Baskerville',serif] text-[28px] font-semibold leading-[40px] text-black sm:text-[34px] sm:leading-[48px] lg:text-[42px] lg:leading-[60px]"
            style={{ animationDelay: "0.1s" }}
          >
            {title}
          </h2>

          {/* Accent underline */}
          <span
            aria-hidden="true"
            className="th-grow mx-auto mt-3 block h-[4px] rounded-full bg-[#2D5CB0] md:mx-0"
          />

          <p
            className="th-fade-up mt-4 font-['Manrope',sans-serif] text-base font-normal leading-7 text-black sm:text-lg sm:leading-8 lg:text-[24px] lg:leading-[38px]"
            style={{ animationDelay: "0.3s" }}
          >
            {description}
          </p>
        </div>

        {/* Image collage */}
        <div className="relative h-[230px] w-[310px] shrink-0 sm:h-[260px] sm:w-[360px] lg:h-[320px] lg:w-[440px]">
          {/* Main large circle */}
          <div
            className="th-pop-in absolute right-0 top-0"
            style={{ animationDelay: "0.25s" }}
          >
            <div className="th-float group h-[190px] w-[190px] overflow-hidden rounded-full border-4 border-white shadow-lg transition-shadow duration-300 hover:shadow-2xl sm:h-[215px] sm:w-[215px] lg:h-[276px] lg:w-[276px]">
              <img
                src={mainImage}
                alt="Care team members sharing a moment with a resident"
                className="h-full w-full origin-top object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>

          {/* Small circle (hands) */}
          <div
            className="th-pop-in absolute left-0 top-[80px] sm:top-[90px] lg:top-[111px]"
            style={{ animationDelay: "0.5s" }}
          >
            <div
              className="th-float-alt group h-[86px] w-[86px] overflow-hidden rounded-full border-4 border-white shadow-md transition-shadow duration-300 hover:shadow-xl sm:h-[100px] sm:w-[100px] lg:h-[124px] lg:w-[124px]"
              style={{ animationDelay: "0.8s" }}
            >
              <img
                src={secondaryImage}
                alt="Hands holding in comfort and support"
                className="h-full w-full origin-top object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>

          {/* Yellow accent dot */}
          <div
            className="th-pop-in absolute left-[88px] top-[185px] sm:left-[105px] sm:top-[205px] lg:left-[132px] lg:top-[256px]"
            style={{ animationDelay: "0.75s" }}
            aria-hidden="true"
          >
            <span className="th-pulse block h-10 w-10 rounded-full bg-yellow-400 sm:h-11 sm:w-11 lg:h-[60px] lg:w-[60px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamHero;