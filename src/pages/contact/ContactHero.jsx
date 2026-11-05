import React from "react";
import heroimg2 from "../../assets/Images/ellipse3.jpg";
import heroimg1 from "../../assets/Images/Ellipse 5.svg";

/**
 * ContactHero: responsive hero section with entrance + ambient animations.
 *
 * Fonts (add once in index.html if not already loaded):
 * <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@700&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">
 *
 * - No extra dependencies: animations are pure CSS keyframes (injected below).
 * - Respects `prefers-reduced-motion`.
 * - The section uses a negative top margin so the gradient shows behind the
 *   sticky, transparent Navbar. Its inner container matches the Navbar's
 *   container so both line up at every breakpoint.
 */

const animationStyles = `
@keyframes ch-fade-up {
  from { opacity: 0; transform: translate3d(0, 28px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes ch-pop-in {
  from { opacity: 0; transform: scale(0.6); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes ch-slide-in-left {
  from { opacity: 0; transform: translate3d(-36px, 0, 0) scale(0.8); }
  to   { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
@keyframes ch-reveal-img {
  from { opacity: 0; transform: scale(0.85); clip-path: circle(0% at 50% 50%); }
  to   { opacity: 1; transform: scale(1);    clip-path: circle(75% at 50% 50%); }
}
@keyframes ch-line-grow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes ch-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%      { transform: translate3d(0, -10px, 0); }
}
@keyframes ch-float-slow {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%      { transform: translate3d(0, 8px, 0); }
}
@keyframes ch-bounce-soft {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50%      { transform: translate3d(4px, -8px, 0) scale(1.08); }
}
@keyframes ch-drift {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50%      { transform: translate3d(24px, -18px, 0) scale(1.08); }
}

.ch-fade-up       { opacity: 0; animation: ch-fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.ch-pop-in        { opacity: 0; animation: ch-pop-in 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
.ch-slide-in-left { opacity: 0; animation: ch-slide-in-left 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.ch-reveal-img    { opacity: 0; animation: ch-reveal-img 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.ch-line-grow     { transform-origin: left center; transform: scaleX(0); animation: ch-line-grow 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.ch-float         { animation: ch-float 6s ease-in-out infinite; }
.ch-float-slow    { animation: ch-float-slow 7s ease-in-out infinite; }
.ch-bounce-soft   { animation: ch-bounce-soft 4.5s ease-in-out infinite; }
.ch-drift         { animation: ch-drift 14s ease-in-out infinite; }

.ch-delay-1 { animation-delay: 0.1s; }
.ch-delay-2 { animation-delay: 0.25s; }
.ch-delay-3 { animation-delay: 0.4s; }
.ch-delay-4 { animation-delay: 0.55s; }
.ch-delay-5 { animation-delay: 0.7s; }
.ch-delay-6 { animation-delay: 0.9s; }

@media (prefers-reduced-motion: reduce) {
  .ch-fade-up, .ch-pop-in, .ch-slide-in-left, .ch-reveal-img, .ch-line-grow,
  .ch-float, .ch-float-slow, .ch-bounce-soft, .ch-drift {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
`;

const ImageCluster = () => (
  <div className="relative mx-auto aspect-[280/200] w-full max-w-[340px] sm:max-w-[400px] md:ml-auto md:mr-0 md:w-full md:max-w-[360px] lg:max-w-[440px] xl:max-w-[500px]">
    {/* Large circle (outer floats, inner reveals) */}
    <div className="ch-float absolute right-0 top-0 aspect-square w-[63%]">
      <div className="ch-reveal-img ch-delay-2 h-full w-full overflow-hidden rounded-full bg-slate-300 shadow-[0_20px_50px_-20px_rgba(45,92,176,0.45)]">
        <img
          src={heroimg2}
          alt="Three older women smiling together"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </div>
    </div>

    {/* Small circle */}
    <div className="ch-float-slow absolute left-0 top-[36%] aspect-square w-[27%]">
      <div className="ch-slide-in-left ch-delay-4 h-full w-full overflow-hidden rounded-full border-[3px] border-white bg-slate-300 shadow-lg">
        <img
          src={heroimg1}
          alt="Caregiver assisting an older man"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-110"
        />
      </div>
    </div>

    {/* Yellow dot */}
    <div className="ch-bounce-soft absolute bottom-0 left-[30%] aspect-square w-[14%]">
      <span
        aria-hidden="true"
        className="ch-pop-in ch-delay-6 block h-full w-full rounded-full bg-[#fdc614]"
      />
    </div>
  </div>
);

export default function ContactHero() {
  return (
    <section
      className="
        relative overflow-hidden
        -mt-14 sm:-mt-16 lg:-mt-[72px]
        bg-gradient-to-br from-[#f6f4f1] via-[#eef3fb] to-[#f3f6fb]
        font-['Manrope',sans-serif] text-black
      "
    >
      <style>{animationStyles}</style>

      {/* Ambient background blobs */}
      <span
        aria-hidden="true"
        className="ch-drift pointer-events-none absolute -left-16 top-1/3 h-40 w-40 rounded-full bg-[#8aa1cf]/20 blur-3xl sm:h-56 sm:w-56 lg:h-72 lg:w-72"
      />
      <span
        aria-hidden="true"
        className="ch-drift pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-[#fdc614]/20 blur-3xl [animation-delay:-6s] sm:h-56 sm:w-56 lg:h-72 lg:w-72"
      />

      {/* Same container as Navbar */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="
            grid grid-cols-1 items-center gap-8
            pb-10 pt-[calc(3.5rem+1.5rem)]
            sm:gap-10 sm:pb-12 sm:pt-[calc(4rem+2rem)]
            md:min-h-[380px] md:grid-cols-2 md:gap-8 md:pb-14
            lg:min-h-[420px] lg:gap-12 lg:pt-[calc(72px+2.5rem)]
            xl:min-h-[460px]
          "
        >
          {/* Left: text */}
          <div className="flex w-full flex-col items-start gap-3 text-left sm:gap-4 lg:gap-[17px]">
            <h1 className="ch-fade-up ch-delay-1 font-['Libre_Baskerville',Georgia,serif] text-[28px] font-bold leading-[1.3] text-black min-[400px]:text-[30px] sm:text-[34px] md:text-[36px] lg:text-[42px] lg:leading-[60px] xl:text-[46px]">
              Contact Us
            </h1>

            {/* Accent underline */}
            <span
              aria-hidden="true"
              className="ch-line-grow ch-delay-3 block h-[4px] w-16 rounded-full bg-[#2D5CB0] sm:w-20 lg:w-24"
            />

            <p className="ch-fade-up ch-delay-4 w-full max-w-[460px] text-[16px] font-normal leading-[1.65] text-black sm:max-w-[520px] sm:text-[18px] md:max-w-[440px] lg:max-w-[560px] lg:text-[21px] lg:leading-[36px] xl:text-[24px] xl:leading-[38px]">
              To schedule a free phone consultation with our care team, please
              fill out the contact form below and we&apos;ll be in touch shortly!
            </p>
          </div>

          {/* Right: image cluster */}
          <ImageCluster />
        </div>
      </div>
    </section>
  );
}