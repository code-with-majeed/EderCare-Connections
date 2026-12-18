import { useState, useEffect, useRef } from "react";

const SITUATIONS = [
  {
    id: "card-1",
    title: "Someone I love is in the hospital.",
    explanation:
      "An unexpected hospital stay can bring difficult decisions and uncertainty about what happens next. We help you communicate with the hospital team, advocate for your loved one’s needs, and work through discharge planning and follow-up care.",
    hoverColor: "#FDF0AE",
  },
  {
    id: "card-2",
    title: "We need help finding or paying for care.",
    explanation:
      "Finding the right care can feel overwhelming, especially when costs and paperwork are involved. We help you explore care settings, navigate long-term care Medicaid paperwork, and coordinate the placement process.",
    hoverColor: "#BFCDE8",
  },
  {
    id: "card-3",
    title: "Is home still the right place?",
    explanation:
      "When everyday life starts to feel less manageable, it can be hard to know what needs to change. We help assess needs, explore support at home, and consider other living arrangements when appropriate.",
    hoverColor: "#E8B9AE",
  },
  {
    id: "card-4",
    title: "I can’t always be there.",
    explanation:
      "Caring from a distance comes with its own worries. We provide local visits, care coordination, appointment support, and updates to help you stay involved.",
    hoverColor: "#FDF0AE",
  },
  {
    id: "card-5",
    title: "It’s becoming too much.",
    explanation:
      "You may be carrying more than you can manage alone. We help organize the moving parts of care, connect you with resources, and work through practical next steps.",
    hoverColor: "#BFCDE8",
  },
  {
    id: "plan-future",
    title: "I want to plan for my own future.",
    explanation:
      "You deserve a voice in what comes next. We help you explore your options and plan around your needs, preferences, and the support available to you.",
    hoverColor: "#E8B9AE",
  },
];

const CONTACT_HREF = "/contact/";
const CLOSE_DURATION = 220; // ms, matches the exit animation below

export default function WhatsOnYourMind() {
  const [activeId, setActiveId] = useState(null);
  const [closing, setClosing] = useState(false);
  // Reveal state lives in React so re-renders can never remove it
  const [visible, setVisible] = useState({});
  const active = SITUATIONS.find((s) => s.id === activeId) || null;

  const sectionRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closingRef = useRef(false);

  // Returns the visible class for a given reveal key
  const vis = (key) => (visible[key] ? "ecc-visible" : "");

  const openModal = (id, e) => {
    lastTriggerRef.current = e.currentTarget;
    closingRef.current = false;
    setClosing(false);
    setActiveId(id);
  };

  // Plays the exit animation, then unmounts the modal
  const closeModal = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);

    setTimeout(() => {
      setActiveId(null);
      setClosing(false);
      closingRef.current = false;
      lastTriggerRef.current?.focus();
    }, CLOSE_DURATION);
  };

  // Scroll-triggered entrance animations (header + cards)
  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll("[data-reveal]");
    if (!elements || elements.length === 0) return;

    const revealAll = () => {
      const all = {};
      elements.forEach((el) => {
        all[el.dataset.reveal] = true;
      });
      setVisible((prev) => ({ ...prev, ...all }));
    };

    if (typeof IntersectionObserver === "undefined") {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.dataset.reveal;
            setVisible((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Escape key, body scroll lock, focus the close button when modal opens
  useEffect(() => {
    if (!active) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };

    document.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="whats-on-your-mind-heading"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#F1F4FA] via-[#F6F7FB] to-[#F8F8F4] px-4 py-12 font-['Manrope',sans-serif] min-[480px]:py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:py-24"
    >
      <style>{`
        /* ---------- Keyframes ---------- */
        @keyframes eccRise {
          from {
            opacity: 0;
            transform: translateY(32px) scale(0.98);
            filter: blur(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes eccBarGrow {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }

        @keyframes eccOverlayIn  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes eccOverlayOut { from { opacity: 1; } to { opacity: 0; } }

        @keyframes eccModalIn {
          from { opacity: 0; transform: translateY(28px) scale(0.94); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes eccModalOut {
          from { opacity: 1; transform: translateY(0) scale(1); }
          to   { opacity: 0; transform: translateY(20px) scale(0.96); }
        }

        /* Bottom-sheet motion for small screens */
        @keyframes eccSheetIn {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
        @keyframes eccSheetOut {
          from { transform: translateY(0); }
          to   { transform: translateY(100%); }
        }

        @keyframes eccPop {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes eccLineGrow {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        @keyframes eccDriftA {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(40px, 24px); }
        }

        @keyframes eccDriftB {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-36px, -28px); }
        }

        @keyframes eccArrowNudge {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(3px); }
        }

        /* ---------- Scroll reveal ---------- */
        .ecc-reveal { opacity: 0; }
        .ecc-reveal.ecc-visible {
          opacity: 1;
          animation: eccRise 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        .ecc-bar {
          transform-origin: center;
          opacity: 0;
        }
        .ecc-visible .ecc-bar,
        .ecc-bar.ecc-visible {
          opacity: 1;
          animation: eccBarGrow 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
        }

        /* ---------- Background orbs ---------- */
        .ecc-orb-1 { animation: eccDriftA 14s ease-in-out infinite; }
        .ecc-orb-2 { animation: eccDriftB 18s ease-in-out infinite; }

        /* ---------- Overlay + modal ---------- */
        .ecc-overlay-in  { animation: eccOverlayIn 0.25s ease-out both; }
        .ecc-overlay-out { animation: eccOverlayOut ${CLOSE_DURATION}ms ease-in both; }

        .ecc-modal-in  { animation: eccModalIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .ecc-modal-out { animation: eccModalOut ${CLOSE_DURATION}ms ease-in both; }

        .ecc-modal-panel {
          max-height: 90vh;
          max-height: 90dvh;
        }

        .ecc-modal-body {
          padding-bottom: max(1.75rem, env(safe-area-inset-bottom));
        }

        @media (max-width: 639px) {
          .ecc-modal-in  { animation: eccSheetIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both; }
          .ecc-modal-out { animation: eccSheetOut ${CLOSE_DURATION}ms ease-in both; }
        }

        /* Staggered content inside the modal */
        .ecc-pop  { animation: eccPop 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .ecc-line { transform-origin: center; animation: eccLineGrow 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.28s both; }

        /* ---------- Situation card ---------- */
        /* Card stays white in every state */
        .ecc-situation-card {
          background: #FFFFFF !important;
          background-color: #FFFFFF !important;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          transition:
            box-shadow 0.4s ease,
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.3s ease;
        }

        .ecc-situation-card:hover {
          background: #FFFFFF !important;
          background-color: #FFFFFF !important;
        }

        /* Left accent bar: hidden by default */
        .ecc-card-accent {
          background-color: var(--card-hover-color);
          transform: scaleY(0);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Arrow default appearance */
        .ecc-card-arrow {
          background-color: #F1F4FA;
          color: #2D5CB0;
          transition:
            background-color 0.35s ease,
            color 0.35s ease,
            transform 0.35s ease;
        }

        /* Selected card (while modal is open) */
        .ecc-situation-card[aria-expanded="true"] .ecc-card-accent { transform: scaleY(1); }
        .ecc-situation-card[aria-expanded="true"] .ecc-card-arrow {
          background-color: var(--card-hover-color);
          color: #252525;
        }

        /* Touch feedback on every device */
        .ecc-situation-card:active { transform: scale(0.985); }

        /* Hover effects only where a real hover exists (avoids sticky hover on touch screens) */
        @media (hover: hover) and (pointer: fine) {
          .ecc-situation-card:hover {
            transform: translateY(-6px);
            border-color: rgba(45, 92, 176, 0.3);
            box-shadow: 0 22px 40px -18px rgba(45, 92, 176, 0.38);
          }
          .ecc-situation-card:hover .ecc-card-accent { transform: scaleY(1); }
          .ecc-situation-card:hover .ecc-card-arrow {
            background-color: var(--card-hover-color);
            color: #252525;
            animation: eccArrowNudge 0.9s ease-in-out infinite;
          }
        }

        /* ---------- CTA button ---------- */
        .ecc-cta {
          position: relative;
          overflow: hidden;
          transition:
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            background-color 0.3s ease;
        }

        .ecc-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.25) 0%,
            transparent 50%
          );
          transform: translateX(-100%);
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ecc-cta:active { transform: translateY(0) scale(0.98); }

        @media (hover: hover) and (pointer: fine) {
          .ecc-cta:hover::before { transform: translateX(100%); }
          .ecc-cta:hover {
            transform: translateY(-3px);
            box-shadow: 0 14px 30px -10px rgba(45, 92, 176, 0.55);
          }
        }

        /* ---------- Short landscape phones ---------- */
        @media (max-height: 500px) {
          .ecc-modal-panel { max-height: 96vh; max-height: 96dvh; }
        }

        /* ---------- Reduced motion ---------- */
        @media (prefers-reduced-motion: reduce) {
          .ecc-reveal,
          .ecc-reveal.ecc-visible,
          .ecc-bar {
            opacity: 1 !important;
            animation: none !important;
            transform: none !important;
            filter: none !important;
          }

          .ecc-overlay-in,
          .ecc-overlay-out,
          .ecc-modal-in,
          .ecc-modal-out,
          .ecc-pop,
          .ecc-line,
          .ecc-orb-1,
          .ecc-orb-2 {
            animation: none !important;
          }

          .ecc-situation-card,
          .ecc-card-accent,
          .ecc-card-arrow,
          .ecc-cta,
          .ecc-cta::before {
            transition: none !important;
          }

          .ecc-situation-card:hover,
          .ecc-situation-card:active,
          .ecc-cta:hover,
          .ecc-cta:active {
            transform: none !important;
          }

          .ecc-situation-card:hover .ecc-card-arrow { animation: none !important; }
        }
      `}</style>

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="ecc-orb-1 pointer-events-none absolute -left-24 top-10 h-[200px] w-[200px] rounded-full bg-[#BFCDE8]/40 blur-3xl sm:h-[260px] sm:w-[260px]"
      />

      <div
        aria-hidden="true"
        className="ecc-orb-2 pointer-events-none absolute -right-20 bottom-0 h-[220px] w-[220px] rounded-full bg-[#E8B9AE]/30 blur-3xl sm:h-[300px] sm:w-[300px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section heading */}
        <header className="mx-auto mb-8 max-w-2xl text-center min-[480px]:mb-10 sm:mb-14">
          <span
            data-reveal="bar"
            className={`ecc-reveal ecc-bar ${vis(
              "bar"
            )} mb-3 inline-block h-1 w-12 rounded-full bg-[#2D5CB0]`}
            aria-hidden="true"
          />

          <h2
            id="whats-on-your-mind-heading"
            data-reveal="heading"
            className={`ecc-reveal ${vis(
              "heading"
            )} text-[24px] leading-[1.3] text-black min-[400px]:text-[28px] min-[480px]:text-[30px] sm:text-[34px] md:text-[38px] lg:text-[40px]`}
            style={{
              fontFamily: '"Libre Baskerville", serif',
              fontWeight: 600,
              animationDelay: "0.1s",
            }}
          >
            What’s on your mind?
          </h2>

          <p
            data-reveal="subtext"
            className={`ecc-reveal ${vis(
              "subtext"
            )} mx-auto mt-3 max-w-xl text-[14px] leading-[23px] text-[#252525]/80 min-[400px]:text-[15px] min-[400px]:leading-[24px] sm:text-[16px] sm:leading-[26px]`}
            style={{ animationDelay: "0.22s" }}
          >
            Select the situation that sounds most like yours to see how we can
            help.
          </p>
        </header>

        {/* Situation cards: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div
          role="group"
          aria-label="Choose what best describes your situation"
          className="grid grid-cols-1 gap-3 min-[480px]:gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {SITUATIONS.map((item, index) => {
            const isActive = item.id === activeId;

            return (
              <button
                key={item.id}
                type="button"
                data-reveal={item.id}
                aria-haspopup="dialog"
                aria-expanded={isActive}
                onClick={(e) => openModal(item.id, e)}
                style={{
                  animationDelay: `${index * 90}ms`,
                  backgroundColor: "#FFFFFF",
                  "--card-hover-color": item.hoverColor,
                }}
                className={[
                  "ecc-reveal ecc-situation-card group relative flex min-h-[92px] w-full items-center gap-3 overflow-hidden",
                  vis(item.id),
                  "min-[480px]:min-h-[104px] min-[480px]:gap-4 sm:min-h-[120px]",
                  "rounded-2xl border border-[#DDE4F1] p-4 text-left min-[480px]:p-5 sm:p-6",
                  "shadow-[0_2px_12px_-4px_rgba(45,92,176,0.12)]",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] focus-visible:ring-offset-2",
                  isActive ? "ring-1 ring-[#2D5CB0]" : "",
                ].join(" ")}
              >
                {/* Left accent bar */}
                <span
                  aria-hidden="true"
                  className="ecc-card-accent absolute left-0 top-0 h-full w-1 origin-top"
                />

                {/* Card title */}
                <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug text-[#252525] min-[480px]:text-[16px] sm:text-[17px]">
                  {item.title}
                </span>

                {/* Arrow */}
                <span
                  aria-hidden="true"
                  className="ecc-card-arrow flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base"
                >
                  →
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal (bottom sheet on phones, centered dialog on larger screens) */}
      {active && (
        <div
          className={`${
            closing ? "ecc-overlay-out" : "ecc-overlay-in"
          } fixed inset-0 z-50 flex items-end justify-center bg-[#0f1b33]/55 backdrop-blur-sm sm:items-center sm:p-4`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            key={active.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="situation-modal-title"
            aria-describedby="situation-modal-desc"
            className={`${
              closing ? "ecc-modal-out" : "ecc-modal-in"
            } ecc-modal-panel relative flex w-full max-w-none flex-col overflow-hidden rounded-t-3xl bg-gradient-to-br from-white via-[#F6F7FB] to-[#F1F4FA] shadow-[0_30px_80px_-20px_rgba(15,27,51,0.6)] sm:max-w-lg sm:rounded-3xl`}
          >
            {/* Modal top accent */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#FDF0AE] via-[#BFCDE8] to-[#E8B9AE]"
            />

            {/* Decorative orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#BFCDE8]/40 blur-2xl"
            />

            {/* Mobile drag-handle look */}
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-[#252525]/15 sm:hidden"
            />

            {/* Close button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-3 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full text-[#252525]/70 transition hover:bg-[#BFCDE8]/40 hover:text-[#2D5CB0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] sm:right-4 sm:top-5"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {/* Scrollable content (keeps the modal usable on very small / landscape screens) */}
            <div className="ecc-modal-body relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-7 pt-6 text-center min-[480px]:px-7 sm:px-9 sm:pb-9 sm:pt-10">
              <h3
                id="situation-modal-title"
                className="ecc-pop mx-auto max-w-[90%] text-[19px] leading-[1.4] text-black min-[480px]:text-[21px] sm:text-[24px]"
                style={{
                  fontFamily: '"Libre Baskerville", serif',
                  fontWeight: 600,
                  animationDelay: "0.12s",
                }}
              >
                {active.title}
              </h3>

              <div
                aria-hidden="true"
                className="ecc-line mx-auto my-4 h-px w-16 bg-[#2D5CB0]/30"
              />

              <p
                id="situation-modal-desc"
                className="ecc-pop text-[14.5px] leading-[25px] text-[#252525] min-[480px]:text-[15px] sm:text-[16px] sm:leading-[28px]"
                style={{ animationDelay: "0.24s" }}
              >
                {active.explanation}
              </p>

              <div
                className="ecc-pop mt-6 flex flex-col items-center gap-3 sm:mt-7 sm:flex-row sm:justify-center"
                style={{ animationDelay: "0.36s" }}
              >
                <a
                  href={CONTACT_HREF}
                  className="ecc-cta flex min-h-[48px] w-full items-center justify-center rounded-[30px] bg-[#2D5CB0] px-7 py-[14px] text-center text-[15px] font-medium text-white hover:bg-[#234a8f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] focus-visible:ring-offset-2 sm:w-auto sm:text-base"
                >
                  Talk with us
                </a>

                <button
                  type="button"
                  onClick={closeModal}
                  className="min-h-[44px] px-3 text-base font-semibold text-[#2D5CB0] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] focus-visible:ring-offset-2"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}