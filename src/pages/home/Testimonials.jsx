import React, { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import avatarOne from "../../assets/Images/yourp1.jpg";
import avatarTwo from "../../assets/Images/yourpian.jpg";
import avatarThree from "../../assets/Images/review3.jpg";
import avatarFour from "../../assets/Images/review4.jpg";
import avatarFive from "../../assets/Images/review5.jpg";
import avatarSix from "../../assets/Images/review6.jpg";

const testimonials = [
  {
    quote:
      "ElderCare Connections helped me navigate the Medicaid application process and get a family member admitted into long-term care. Rachel's experience and knowledge made such a big difference.",
    name: "RK",
    detail: "Medicaid & long-term care placement",
    image: avatarOne,
    color: "bg-[#BFCDE8]",
  },
  {
    quote:
      "Thank you for sticking with us. Your presence and care mean the world to all of us.",
    name: "Patti",
    detail: "Ongoing care management",
    image: avatarFive,
    color: "bg-[#FDF0AE]",
  },
  {
    quote:
      "Your insights over the past few months have been an incredible help as I try to understand how to manage this stage of life with my parents.",
    name: "JM",
    detail: "Guidance for aging parents",
    image: avatarFour,
    color: "bg-[#E8B9AE]",
  },
  {
    quote:
      "Meeting with you felt like a catharsis for two very tired caregivers. Your clear grasp of what our family needs has given us new tools for the decisions ahead.",
    name: "AB",
    detail: "Caregiver support & planning",
    image: avatarThree,
    color: "bg-[#FDF0AE]",
  },
  {
    quote:
      "The information and your frank, gentle way of delivering it were perfect. It gave me confidence to move ahead and a clear reference for the changes we are making.",
    name: "David R",
    detail: "Care consultation",
    image: avatarTwo,
    color: "bg-[#BFCDE8]",
  },
  {
    quote:
      "We are all so grateful for Meg's involvement in this life stage. We often say, 'Thank God for Meg!'",
    name: "Karen L",
    detail: "Family care coordination",
    image: avatarSix,
    color: "bg-[#E8B9AE]",
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("test-visible");
          }
        });
      },
      { threshold: 0.05 }
    );

    const elements = sectionRef.current?.querySelectorAll(".test-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-white"
      aria-labelledby="testimonials-heading"
    >
      <style>{`
        /* =========================================================
           Entrance
           ========================================================= */
        .test-animate {
          opacity: 0;
        }

        .test-animate.test-visible {
          opacity: 1;
          animation: test-rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes test-rise {
          from {
            opacity: 0;
            transform: translateY(30px);
            filter: blur(4px);
          }
        }

        /* Heading underline draws in after the heading lands */
        .test-underline {
          transform: scaleX(0);
          transform-origin: center;
        }
        .test-animate.test-visible .test-underline {
          animation: test-underline-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards;
        }
        @keyframes test-underline-in {
          to { transform: scaleX(1); }
        }

        /* Sub-text fades in slightly after the heading */
        .test-animate.test-visible .test-sub {
          animation: test-fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.25s backwards;
        }
        @keyframes test-fade-up {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
        }

        /* Cards rise one after another */
        .test-grid .test-card {
          opacity: 0;
        }
        .test-grid.test-visible .test-card {
          opacity: 1;
          animation: test-card-in 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
        .test-grid.test-visible .test-card:nth-child(1) { animation-delay: 0.08s; }
        .test-grid.test-visible .test-card:nth-child(2) { animation-delay: 0.18s; }
        .test-grid.test-visible .test-card:nth-child(3) { animation-delay: 0.28s; }
        .test-grid.test-visible .test-card:nth-child(4) { animation-delay: 0.38s; }
        .test-grid.test-visible .test-card:nth-child(5) { animation-delay: 0.48s; }
        .test-grid.test-visible .test-card:nth-child(6) { animation-delay: 0.58s; }

        @keyframes test-card-in {
          from {
            opacity: 0;
            transform: translateY(32px) scale(0.97);
            filter: blur(3px);
          }
        }

        /* Stars pop in one by one after their card lands */
        .test-grid.test-visible .test-star {
          animation: test-star-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        }
        .test-grid.test-visible .test-card:nth-child(1) .test-star { animation-delay: calc(0.45s + var(--i) * 0.06s); }
        .test-grid.test-visible .test-card:nth-child(2) .test-star { animation-delay: calc(0.55s + var(--i) * 0.06s); }
        .test-grid.test-visible .test-card:nth-child(3) .test-star { animation-delay: calc(0.65s + var(--i) * 0.06s); }
        .test-grid.test-visible .test-card:nth-child(4) .test-star { animation-delay: calc(0.75s + var(--i) * 0.06s); }
        .test-grid.test-visible .test-card:nth-child(5) .test-star { animation-delay: calc(0.85s + var(--i) * 0.06s); }
        .test-grid.test-visible .test-card:nth-child(6) .test-star { animation-delay: calc(0.95s + var(--i) * 0.06s); }

        @keyframes test-star-in {
          from {
            opacity: 0;
            transform: scale(0.3) rotate(-20deg);
          }
        }

        /* Avatar slides in from the left after the card lands */
        .test-grid.test-visible .test-avatar-wrap {
          animation: test-avatar-in 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.6s backwards;
        }
        @keyframes test-avatar-in {
          from {
            opacity: 0;
            transform: translateX(-12px) scale(0.9);
          }
        }

        /* =========================================================
           Card styling + hover
           ========================================================= */
        .test-card {
          position: relative;
          isolation: isolate;
          -webkit-tap-highlight-color: transparent;
          transition:
            transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.5s ease;
        }

        /* big decorative quote mark */
        .test-card::before {
          content: '\\201C';
          position: absolute;
          top: 4px;
          right: 18px;
          z-index: -1;
          font-family: "Libre Baskerville", serif;
          font-size: 96px;
          line-height: 1;
          color: rgba(37, 37, 37, 0.07);
          pointer-events: none;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), color 0.4s ease;
        }

        /* soft light sweep on hover */
        .test-card::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          border-radius: inherit;
          background: linear-gradient(
            115deg,
            transparent 35%,
            rgba(255, 255, 255, 0.35) 50%,
            transparent 65%
          );
          transform: translateX(-120%);
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        .test-avatar {
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease;
        }
        .test-star {
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* Hover only on real pointers (no sticky hover on touch) */
        @media (hover: hover) and (pointer: fine) {
          .test-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 22px 44px -14px rgba(37, 37, 37, 0.22);
          }
          .test-card:hover::before {
            transform: translateY(-4px) scale(1.08);
            color: rgba(37, 37, 37, 0.11);
          }
          .test-card:hover::after {
            transform: translateX(120%);
          }
          .test-card:hover .test-avatar {
            transform: scale(1.08);
            box-shadow: 0 8px 18px -8px rgba(37, 37, 37, 0.35);
          }
          .test-card:hover .test-star {
            transform: scale(1.15);
          }
          .test-card:hover .test-star:nth-child(1) { transition-delay: 0s; }
          .test-card:hover .test-star:nth-child(2) { transition-delay: 0.04s; }
          .test-card:hover .test-star:nth-child(3) { transition-delay: 0.08s; }
          .test-card:hover .test-star:nth-child(4) { transition-delay: 0.12s; }
          .test-card:hover .test-star:nth-child(5) { transition-delay: 0.16s; }
        }

        /* Gentle press feedback on touch devices */
        .test-card:active {
          transform: scale(0.985);
        }

        /* =========================================================
           Reduced motion
           ========================================================= */
        @media (prefers-reduced-motion: reduce) {
          .test-animate,
          .test-animate.test-visible,
          .test-animate.test-visible .test-sub,
          .test-grid .test-card,
          .test-grid.test-visible .test-card,
          .test-grid.test-visible .test-star,
          .test-grid.test-visible .test-avatar-wrap {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }
          .test-underline,
          .test-animate.test-visible .test-underline {
            transform: scaleX(1);
            animation: none;
          }
          .test-card,
          .test-card::before,
          .test-card::after,
          .test-avatar,
          .test-star {
            transition: none;
          }
          .test-card:hover,
          .test-card:active,
          .test-card:hover::before,
          .test-card:hover .test-avatar,
          .test-card:hover .test-star {
            transform: none;
          }
          .test-card:hover::after {
            transform: translateX(-120%);
          }
        }
      `}</style>

      {/* soft background accents (decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-56 w-56 rounded-full bg-[#BFCDE8]/30 blur-3xl sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-56 w-56 rounded-full bg-[#E8B9AE]/25 blur-3xl sm:h-72 sm:w-72"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-4 py-10 min-[480px]:py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
        {/* Heading */}
        <div className="test-animate mx-auto max-w-[760px] text-center">
          <h2
            id="testimonials-heading"
            className="font-['Libre_Baskerville'] text-[26px] font-semibold capitalize leading-[1.25] text-[#252525] min-[400px]:text-[28px] sm:text-[34px] md:text-[38px] md:leading-[1.3]"
            style={{ textWrap: "balance" }}
          >
            Some Kind Words
          </h2>

          <span
            aria-hidden="true"
            className="test-underline mx-auto mt-3 block h-1 w-14 rounded-full bg-[#2D5CB0] sm:mt-4 sm:w-16"
          />

          <p
            className="test-sub mx-auto mt-3 max-w-[620px] font-['Manrope',sans-serif] text-[14px] leading-[22px] text-[#555] min-[400px]:text-[15px] min-[400px]:leading-6 sm:mt-4 sm:text-[16px] sm:leading-7"
            style={{ textWrap: "pretty" }}
          >
            Families and caregivers share what it means to have experienced,
            compassionate guidance through life's most important decisions.
          </p>
        </div>

        {/* Cards */}
        <div className="test-animate test-grid mt-8 grid w-full grid-cols-1 gap-4 min-[480px]:gap-5 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {testimonials.map(({ quote, name, detail, image, color }) => (
            <figure
              key={`${name}-${quote.slice(0, 24)}`}
              className={`test-card flex min-h-[230px] flex-col overflow-hidden rounded-[18px] px-5 py-5 text-[#252525] shadow-[0_8px_28px_rgba(37,37,37,0.07)] min-[480px]:min-h-[250px] sm:min-h-[270px] sm:px-6 sm:py-6 lg:px-7 lg:py-7 ${color}`}
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              <div
                className="mb-4 flex items-center gap-0.5 text-[#252525]"
                aria-label="5 out of 5 stars"
              >
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    aria-hidden="true"
                    className="test-star h-4 w-4 fill-[#252525] stroke-[#252525] sm:h-[17px] sm:w-[17px]"
                    style={{ "--i": star }}
                  />
                ))}
              </div>

              <blockquote
                className="text-[14px] font-medium leading-[23px] text-[#252525] min-[400px]:text-[14.5px] sm:text-[15px] sm:leading-[25px] lg:text-[15.5px] lg:leading-[26px]"
                style={{ textWrap: "pretty" }}
              >
                "{quote}"
              </blockquote>

              <figcaption className="test-avatar-wrap mt-auto flex items-center gap-3 pt-5 sm:pt-6">
                <img
                  src={image}
                  alt=""
                  className="test-avatar h-11 w-11 shrink-0 rounded-full border-2 border-white/70 object-cover min-[400px]:h-12 min-[400px]:w-12 lg:h-[52px] lg:w-[52px]"
                  loading="lazy"
                />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-bold leading-tight text-[#252525] sm:text-[15px]">
                    {name}
                  </span>
                  <span className="mt-1 block text-[12px] leading-tight text-[#252525]/70 sm:text-[12.5px]">
                    {detail}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;