import React from "react";

// Replace these with your real image files
import heroMain from "../../assets/Images/Blog1.jpg"; // large circle (couple, standing)
import heroSecondary from "../../assets/Images/Blog2.jpg"; // small circle (couple, sitting)

// Scoped keyframes (no tailwind.config changes needed)
const animationStyles = `
  @keyframes bh-fade-up {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes bh-pop-in {
    from { opacity: 0; transform: scale(0.6); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes bh-float {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
  }
  @keyframes bh-float-alt {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(8px); }
  }
  @keyframes bh-pulse {
    0%, 100% { transform: scale(1);    opacity: 1; }
    50%      { transform: scale(1.18); opacity: 0.85; }
  }

  .bh-fade-up { opacity: 0; animation: bh-fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .bh-pop-in  { opacity: 0; animation: bh-pop-in 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
  .bh-float     { animation: bh-float 6s ease-in-out infinite; }
  .bh-float-alt { animation: bh-float-alt 7s ease-in-out infinite; }
  .bh-pulse     { animation: bh-pulse 3s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .bh-fade-up, .bh-pop-in { animation: none !important; opacity: 1 !important; transform: none !important; }
    .bh-float, .bh-float-alt, .bh-pulse { animation: none !important; }
  }
`;

const BlogHero = ({
  title = "The ElderCare Blog",
  description = "A place to learn more about aging and caregiving as we share information, hints, tips, resources, and recommendations for seniors, their families, and their caregivers.",
  mainImage = heroMain,
  secondaryImage = heroSecondary,
}) => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F4F6FA] via-[#F6F8FB] to-[#FBF8F2]">
      <style>{animationStyles}</style>

      <div className="mx-auto flex min-h-[288px] max-w-[1440px] flex-col-reverse items-center gap-10 px-5 py-10 sm:px-6 md:flex-row md:justify-between md:gap-10 md:px-10 md:py-12 lg:px-[4%] lg:py-14 xl:pr-[8%]">
        {/* ---------- Text ---------- */}
        <div className="w-full text-center md:max-w-[480px] md:text-left lg:max-w-[560px]">
          <h1
            className="bh-fade-up font-['Libre_Baskerville',serif] text-[28px] font-bold leading-[38px] text-[#111] sm:text-[32px] sm:leading-[44px] lg:text-[36px] lg:leading-[48px]"
            style={{ animationDelay: "0.1s" }}
          >
            {title}
          </h1>

          <p
            className="bh-fade-up mt-4 font-['Manrope',sans-serif] text-[15px] font-normal leading-[26px] text-[#222] sm:text-base sm:leading-[28px] lg:text-[17px] lg:leading-[30px]"
            style={{ animationDelay: "0.3s" }}
          >
            {description}
          </p>
        </div>

        {/* ---------- Image collage ---------- */}
        <div className="relative h-[230px] w-[310px] shrink-0 sm:h-[250px] sm:w-[350px] lg:h-[270px] lg:w-[400px]">
          {/* Large circle (top right) */}
          <div
            className="bh-pop-in absolute right-0 top-0"
            style={{ animationDelay: "0.25s" }}
          >
            <div className="bh-float group h-[190px] w-[190px] overflow-hidden rounded-full bg-white shadow-md transition-shadow duration-300 hover:shadow-xl sm:h-[205px] sm:w-[205px] lg:h-[225px] lg:w-[225px]">
              <img
                src={mainImage}
                alt="Senior couple sharing a warm moment at home"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>

          {/* Small circle (left, vertically centred) */}
          <div
            className="bh-pop-in absolute left-0 top-[70px] sm:top-[75px] lg:top-[82px]"
            style={{ animationDelay: "0.5s" }}
          >
            <div
              className="bh-float-alt group h-[86px] w-[86px] overflow-hidden rounded-full bg-white shadow-md transition-shadow duration-300 hover:shadow-xl sm:h-[90px] sm:w-[90px] lg:h-[100px] lg:w-[100px]"
              style={{ animationDelay: "0.8s" }}
            >
              <img
                src={secondaryImage}
                alt="Seniors relaxing together on a sofa"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>

          {/* Yellow accent dot (bottom) */}
          <div
            className="bh-pop-in absolute left-[92px] top-[178px] sm:left-[100px] sm:top-[192px] lg:left-[112px] lg:top-[212px]"
            style={{ animationDelay: "0.75s" }}
            aria-hidden="true"
          >
            <span className="bh-pulse block h-9 w-9 rounded-full bg-[#FFC91A] sm:h-10 sm:w-10 lg:h-[42px] lg:w-[42px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;