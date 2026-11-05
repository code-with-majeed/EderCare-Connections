import React, { useEffect, useRef, useState } from "react";
import blogOne from "../../assets/Images/img1.png";
import blogTwo from "../../assets/Images/img2.png";
import blogThree from "../../assets/Images/img3.png";

const posts = [
  {
    title: "Planning Ahead: How to Prepare for Your Own Aging Journey",
    excerpt:
      "Aging well starts with thoughtful planning. Explore practical ways to protect your independence, communicate your wishes...",
    details:
      "Planning for your own aging journey gives you space to consider the support you may want, share your preferences with people you trust, and think through practical next steps. Starting these conversations early can help you feel more prepared as your needs and priorities change.",
    image: blogTwo,
  },
  {
    title: "How to Know When an Aging Loved One Needs Extra Support",
    excerpt:
      "Learn the common signs that an older adult may need additional guidance, care coordination, or changes to their daily support...",
    details:
      "Changes in daily routines, increasing difficulty managing appointments or household tasks, or uncertainty about how to coordinate support can be signs that extra help may be useful. A care manager can help families understand what is changing, explore available options, and organize practical next steps.",
    image: blogOne,
  },
  {
    title: "What Does a Geriatric Care Manager Do—and When Should You Call One?",
    excerpt:
      "Discover how a Geriatric Care Manager can advocate, coordinate care, connect families with resources, and bring clarity to...",
    details:
      "A Geriatric Care Manager helps older adults and families understand care needs and available options. This can include coordinating with healthcare providers, advocating for a person’s preferences, connecting families with resources, and helping organize care as circumstances change.",
    image: blogThree,
  },
];

const patternBg =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M20 10l10 10-10 10-10-10z' fill='none' stroke='%23d9c7c0' stroke-opacity='0.35'/%3E%3C/svg%3E\")";

const OurBlogs = () => {
  const sectionRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [activePost, setActivePost] = useState(null);

  const openPost = (post, event) => {
    lastTriggerRef.current = event.currentTarget;
    setActivePost(post);
  };

  const closeModal = () => {
    setActivePost(null);
    setTimeout(() => lastTriggerRef.current?.focus(), 0);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ob-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".ob-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activePost) return undefined;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActivePost(null);
        setTimeout(() => lastTriggerRef.current?.focus(), 0);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    // Keep the page behind the open modal from scrolling.
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activePost]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#FBF1EC] via-[#FDFBF7] to-[#F6EFF3]"
    >
      <style>{`
        /* ---------- Entrance ---------- */
        .ob-animate {
          opacity: 0;
        }

        .ob-animate.ob-visible {
          opacity: 1;
          animation: ob-rise 0.95s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes ob-rise {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.98);
            filter: blur(4px);
          }
        }

        .ob-animate.ob-card-1 { --base: 0.1s; animation-delay: 0.1s; }
        .ob-animate.ob-card-2 { --base: 0.25s; animation-delay: 0.25s; }
        .ob-animate.ob-card-3 { --base: 0.4s; animation-delay: 0.4s; }

        /* ---------- Card ---------- */
        .ob-card {
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.5s ease;
        }

        .ob-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.14);
        }

        /* Image: wipe-in reveal, then hover zoom */
        .ob-card img {
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ob-card.ob-visible img {
          animation: ob-img-wipe 1.1s cubic-bezier(0.65, 0, 0.35, 1) backwards;
          animation-delay: calc(var(--base, 0s) + 0.15s);
        }

        @keyframes ob-img-wipe {
          from { clip-path: inset(0 100% 0 0); }
          to { clip-path: inset(0 0 0 0); }
        }

        .ob-card:hover img {
          transform: scale(1.06);
        }

        /* Text cascade */
        .ob-card.ob-visible h3,
        .ob-card.ob-visible p,
        .ob-card.ob-visible button {
          animation: ob-text 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
        .ob-card.ob-visible h3 { animation-delay: calc(var(--base, 0s) + 0.4s); }
        .ob-card.ob-visible p { animation-delay: calc(var(--base, 0s) + 0.5s); }
        .ob-card.ob-visible button { animation-delay: calc(var(--base, 0s) + 0.6s); }

        @keyframes ob-text {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
        }

        /* Read More underline slide */
        .ob-card button {
          position: relative;
          align-self: flex-start;
          text-decoration: none;
        }

        .ob-card button:hover {
          text-decoration: none;
        }

        .ob-card button::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 100%;
          height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ob-card:hover button::after,
        .ob-card button:focus-visible::after {
          transform: scaleX(1);
        }

        @keyframes ob-overlay-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes ob-modal-in {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .ob-overlay-in {
          animation: ob-overlay-in 0.2s ease-out both;
        }

        .ob-modal-in {
          animation: ob-modal-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @media (max-height: 520px) {
          .ob-modal-image {
            display: none;
          }

          .ob-modal-content {
            padding: 0.75rem 1rem;
          }

          .ob-modal-content p {
            margin-top: 0.5rem;
            line-height: 1.35;
          }

          .ob-modal-content button {
            margin-top: 0.5rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ob-animate,
          .ob-animate.ob-visible,
          .ob-overlay-in,
          .ob-modal-in {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
          }
          .ob-card.ob-visible img,
          .ob-card.ob-visible h3,
          .ob-card.ob-visible p,
          .ob-card.ob-visible button {
            animation: none;
          }
          .ob-card,
          .ob-card img,
          .ob-card button::after {
            transition: none;
          }
          .ob-card:hover,
          .ob-card:hover img {
            transform: none;
          }
        }
      `}</style>

      {/* Subtle diamond pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{ backgroundImage: patternBg }}
      />

      {/* Heading (stays narrow and centered) */}
      <div className="relative mx-auto max-w-[900px] px-4 pt-12 sm:px-6 sm:pt-16 lg:pt-20">
        <div className="ob-animate mx-auto max-w-[600px] text-center">
         <h2
  className="text-center"
  style={{
    color: "#252525",
    textAlign: "center",
    fontFamily: '"Libre Baskerville"',
    fontSize: "38px",
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "60px",
    textTransform: "capitalize",
  }}
>
  Our Blogs
</h2>
          <p
  className="mx-auto mt-4 max-w-[600px] text-center line-clamp-3"
  style={{
    color: "#252525",
    textAlign: "center",
    fontFamily: "Manrope",
    fontSize: "24px",
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "normal",
  }}
>
  Taking from her experiences as a Certified Geriatric Care Manager,
  Registered Nurse, and daughter, Meg shares valuable knowledge about
  aging and caregiving for seniors, their families, and their
  caregivers.
</p>
        </div>
      </div>

      {/* Cards — full width wrapper (middle card staggered lower on large screens) */}
      <div className="relative mx-auto w-full max-w-[1600px] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-11 lg:pb-20 lg:pt-14">
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-start lg:gap-8">
          {posts.map((post, index) => (
            <article
              key={post.title}
              className={`ob-animate ob-card-${index + 1} ob-card flex min-h-[143px] w-full overflow-hidden rounded-[10px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)] xl:min-h-[170px] ${
                index === 1 ? "lg:mt-9" : ""
              }`}
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              {/* Image */}
              <img
                src={post.image}
                alt={post.title}
                className="w-[38%] shrink-0 object-cover"
              />

              {/* Text */}
              <div className="flex flex-1 flex-col p-3.5 xl:p-5">
                <h3 className="text-[13px] font-semibold leading-snug text-[#252525] xl:text-[15px]">
                  {post.title}
                </h3>
                <p className="mt-2 text-[11px] leading-snug text-[#555] xl:text-[13px]">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(event) => openPost(post, event)}
                  className="mt-auto pt-2 text-[11px] font-semibold text-[#252525] hover:underline xl:text-xs"
                >
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activePost && (
        <div
          className="ob-overlay-in fixed inset-0 z-50 flex items-center justify-center bg-[#0f1b33]/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
            aria-describedby="blog-modal-details"
            className="ob-modal-in relative grid max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-20px_rgba(15,27,51,0.6)] md:max-h-[calc(100dvh-3rem)] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
              aria-label="Close article details"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-[#252525] shadow-sm transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0]"
            >
              <span aria-hidden="true">&times;</span>
            </button>

            <img
              src={activePost.image}
              alt=""
              className="ob-modal-image h-[clamp(5rem,16vh,8rem)] w-full object-cover md:h-full md:min-h-0"
            />
            <div className="ob-modal-content flex min-h-0 flex-col justify-center p-4 sm:p-6 md:p-8">
              <h3
                id="blog-modal-title"
                className="pr-9 font-['Libre_Baskerville',serif] text-base font-semibold leading-snug text-[#252525] min-[400px]:text-lg sm:text-xl"
              >
                {activePost.title}
              </h3>
              <p className="mt-2 font-['Manrope',sans-serif] text-xs leading-5 text-[#555] sm:mt-3 sm:text-sm sm:leading-6">
                {activePost.excerpt.replace(/\.\.\.$/, ".")}
              </p>
              <p
                id="blog-modal-details"
                className="mt-2 font-['Manrope',sans-serif] text-xs leading-5 text-[#252525] sm:mt-3 sm:text-sm sm:leading-6"
              >
                {activePost.details}
              </p>
              <button
                type="button"
                onClick={closeModal}
                className="mt-3 self-start rounded-full border border-[#2D5CB0] px-5 py-1.5 font-['Manrope',sans-serif] text-sm font-semibold text-[#2D5CB0] transition hover:bg-[#2D5CB0] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] focus-visible:ring-offset-2 sm:mt-4 sm:py-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurBlogs;