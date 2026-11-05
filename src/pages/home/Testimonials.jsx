import React, { useEffect, useRef } from "react";

const colors = {
  blue: "bg-[#BFCDE8]",
  yellow: "bg-[#FDF0AE]",
  salmon: "bg-[#E8B9AE]",
  purple: "bg-[#CFC2D8]",
};

const medicaid =
  '"ElderCare Connections Helped Me Navigate The Medicaid Application Process, Along With Getting A Family Member Admitted Into A Long-Term Care Facility. Rachel Is Amazing. Her Experience And Knowledge Made Such A Big Difference. Not Only Did She Help With The Whole Process, But It\'s Clear She Genuinely Cares About All Of Her Clients And Their Families."';

const thankYou =
  '"Thank You For Sticking With Us. Your Presence And Care Means The World To All Of Us."';

const rows = [
  {
    cols: "lg:grid-cols-[76fr_22fr]",
    cards: [
      { text: medicaid, author: "AB", color: colors.blue },
      { text: thankYou, author: "Patti", color: colors.yellow },
    ],
  },
  {
    cols: "lg:grid-cols-[30fr_68fr]",
    cards: [
      {
        text: '"Thank You For Sharing Your Insights These Past Few Months. You Have Been An Incredible Help To Me In Trying To Understand How To Manage This Stage Of Life With My Parents"',
        author: "Suzanne",
        color: colors.yellow,
      },
      {
        text: '"Meeting With You [Meg] Felt Like A Catharsis For Two Very Tired Caregivers (And It Was) But In Reality, It Was Your Clear And Succinct Grasp Of What RS Needs And How To Go Forward That Remains In Our Minds. Meeting With You Is One Of The Best Decisions We\'ve Made In Our Years Caring For RS. You Have Given Us New Tools For Decisions That Need To Be Made & With The Knowledge That We Can Have You To Turn To If We Need Future Advice."',
        author: "AB",
        color: colors.salmon,
      },
    ],
  },
  {
    cols: "lg:grid-cols-[66fr_31fr]",
    cards: [
      {
        text: '"Thank You Again For All Of Your Help With My Parents. All Of The Information And Your Frank, But Gentle Way Of Delivering It Was Perfect. It Will Give Me Something To Reference As We Begin To Make Changes, Both Immediate And Long-Term, And Also The Confidence To Move Ahead Even When It May Be Difficult. I Will Not Hesitate To Contact You As Questions And Issues Arise."',
        author: "AB",
        color: colors.purple,
      },
      {
        text: '"We Are All So Grateful For Meg And Her Involvement In This Life Stage We Are Walking Through. We Say To Each Other Often "Thank God For Meg!""',
        author: "Suzanne",
        color: colors.blue,
      },
    ],
  },
  {
    cols: "lg:grid-cols-[22fr_76fr]",
    cards: [
      { text: thankYou, author: "Patti", color: colors.salmon },
      { text: medicaid, author: "AB", color: colors.yellow },
    ],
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
    <section ref={sectionRef} className="w-full bg-white">
      <style>{`
        /* ---------- Entrance ---------- */
        .test-animate {
          opacity: 0;
        }

        /* Heading: rise + fade */
        h2.test-animate.test-visible {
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

        /* Rows only fade; the cards inside do the movement */
        div.test-animate.test-visible {
          opacity: 1;
          animation: test-fade 0.6s ease backwards;
        }

        @keyframes test-fade {
          from { opacity: 0; }
        }

        .test-animate.test-row-1 { --base: 0.05s; animation-delay: 0.05s; }
        .test-animate.test-row-2 { --base: 0.15s; animation-delay: 0.15s; }
        .test-animate.test-row-3 { --base: 0.25s; animation-delay: 0.25s; }
        .test-animate.test-row-4 { --base: 0.35s; animation-delay: 0.35s; }

        /* Cards cascade within each row (left, then right) */
        .test-visible .test-card {
          animation: test-card-in 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
        .test-visible .test-card:nth-child(1) { animation-delay: calc(var(--base, 0s) + 0.05s); }
        .test-visible .test-card:nth-child(2) { animation-delay: calc(var(--base, 0s) + 0.2s); }

        @keyframes test-card-in {
          from {
            opacity: 0;
            transform: translateY(32px) scale(0.97);
            filter: blur(3px);
          }
        }

        /* ---------- Card hover ---------- */
        .test-card {
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.45s ease;
        }

        .test-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 36px -10px rgba(0,0,0,0.14);
        }

        @media (prefers-reduced-motion: reduce) {
          .test-animate,
          h2.test-animate.test-visible,
          div.test-animate.test-visible {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }
          .test-visible .test-card {
            animation: none;
          }
          .test-card {
            transition: none;
          }
          .test-card:hover {
            transform: none;
          }
        }
      `}</style>

      {/* Full-width wrapper with side padding */}
      <div className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        {/* Heading */}
        <h2 className="test-animate text-center font-['Libre_Baskerville'] text-[38px] font-semibold capitalize leading-[60px] text-[#252525]">
          Some Kind Words
        </h2>

        {/* Rows */}
        <div className="mt-8 flex w-full flex-col gap-4 sm:mt-10">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={`test-animate test-row-${rowIndex + 1} grid w-full grid-cols-1 gap-4 ${row.cols}`}
            >
              {row.cards.map(({ text, author, color }, cardIndex) => (
                <figure
                  key={cardIndex}
                  className={`test-card flex flex-col justify-between rounded-md px-4 py-3.5 text-[#252525] xl:px-5 xl:py-4 ${color}`}
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  <blockquote className="text-[12px] font-medium leading-[16px] capitalize text-[#252525]">
                    {text}
                  </blockquote>
                  <figcaption className="mt-4 text-[11px] font-medium sm:text-xs xl:text-[13px]">
                    - {author}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;