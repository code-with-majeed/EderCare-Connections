// import React, { useEffect, useRef } from "react";

// const services = [
//   {
//     title: "EVALUATE & EDUCATE",
//     bg: "bg-[#93A8D5]",
//     text: "text-white",
//     items: [
//       "In-Home Assessments & Evaluation of Needs",
//       "Evaluation of Housing Alternatives",
//       "Educating Clients about Medical, Legal and Financial Matters",
//       "Long-Term Care Placement, Assessments, & Evaluation of Needs",
//     ],
//   },
//   {
//     title: "COORDINATE",
//     bg: "bg-[#D98F7A]",
//     text: "text-white",
//     items: [
//       "Coordination of Physical and Mental Evaluations",
//       "Coordination of Transportation Services",
//       "Arrangements and Monitoring of Home Care Services and/or Adult Day Care Services",
//       "Assistance with Respite Care Needs and/or Permanent Placement",
//     ],
//   },
//   {
//     title: "COUNSEL & REFER",
//     bg: "bg-[#FDE587]",
//     text: "text-black",
//     items: [
//       "Informal Counseling",
//       "Insurance Counseling: Medicare, Medicaid and Long Term Care",
//       "Referrals to Attorneys, Physicians, Financial Advisors",
//       "Referrals and Coordination of Public Programs",
//     ],
//   },
//   {
//     title: "ADVOCATE & SUPPORT",
//     bg: "bg-[#A99BB8]",
//     text: "text-white",
//     items: [
//       "Long Distance Caregiving Support and Frequent Updates",
//       "Crisis Intervention",
//       "Advocating for Resident's Rights and Good Care Practices at Long Term Care Facilities",
//       "Resolving Problems Encountered with Long-Term Care",
//     ],
//   },
// ];

// const GeriatricCareServices = () => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("gcs-visible");
//           }
//         });
//       },
//       { threshold: 0.05 },
//     );

//     const elements = sectionRef.current?.querySelectorAll(".gcs-animate");
//     elements?.forEach((el) => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section id="geriatric-care-services" ref={sectionRef} className="w-full scroll-mt-[72px] bg-white">
//       <style>{`
//         /* ---------- Entrance (animation-based so hover transitions stay independent) ---------- */
//         .gcs-animate {
//           opacity: 0;
//         }

//         .gcs-animate.gcs-visible {
//           opacity: 1;
//           animation: gcs-rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards;
//         }

//         @keyframes gcs-rise {
//           from {
//             opacity: 0;
//             transform: translateY(36px) scale(0.98);
//             filter: blur(4px);
//           }
//         }

//         @keyframes gcs-item {
//           from {
//             opacity: 0;
//             transform: translateX(-10px);
//           }
//         }

//         .gcs-animate.gcs-card-1 { --base: 0.1s; animation-delay: 0.1s; }
//         .gcs-animate.gcs-card-2 { --base: 0.22s; animation-delay: 0.22s; }
//         .gcs-animate.gcs-card-3 { --base: 0.34s; animation-delay: 0.34s; }
//         .gcs-animate.gcs-card-4 { --base: 0.46s; animation-delay: 0.46s; }

//         /* ---------- Card ---------- */
//         .gcs-card {
//           position: relative;
//           overflow: hidden;
//           transition:
//             transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
//             box-shadow 0.5s ease;
//         }

//         /* soft light sweep on hover */
//         .gcs-card::after {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(
//             115deg,
//             transparent 30%,
//             rgba(255, 255, 255, 0.22) 50%,
//             transparent 70%
//           );
//           transform: translateX(-120%);
//           transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
//           pointer-events: none;
//         }

//         .gcs-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 24px 44px -14px rgba(0, 0, 0, 0.2);
//         }

//         .gcs-card:hover::after {
//           transform: translateX(120%);
//         }

//         /* ---------- Staggered list items ---------- */
//         .gcs-card.gcs-visible li {
//           animation: gcs-item 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
//         }
//         .gcs-card.gcs-visible li:nth-child(1) { animation-delay: calc(var(--base, 0s) + 0.35s); }
//         .gcs-card.gcs-visible li:nth-child(2) { animation-delay: calc(var(--base, 0s) + 0.45s); }
//         .gcs-card.gcs-visible li:nth-child(3) { animation-delay: calc(var(--base, 0s) + 0.55s); }
//         .gcs-card.gcs-visible li:nth-child(4) { animation-delay: calc(var(--base, 0s) + 0.65s); }

//         .gcs-card li {
//           transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
//         }

//         .gcs-card:hover li {
//           transform: translateX(4px);
//         }
//         .gcs-card:hover li:nth-child(2) { transition-delay: 0.04s; }
//         .gcs-card:hover li:nth-child(3) { transition-delay: 0.08s; }
//         .gcs-card:hover li:nth-child(4) { transition-delay: 0.12s; }

//         /* Subtitle: 850px max width, 24px font on desktop -> wraps into 2 balanced lines */
//         .gcs-subtitle {
//           font-size: 16px;
//           text-wrap: balance;
//         }
//         @media (min-width: 640px) {
//           .gcs-subtitle {
//             font-size: 20px;
//           }
//         }
//         @media (min-width: 1024px) {
//           .gcs-subtitle {
//             font-size: 24px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .gcs-animate,
//           .gcs-animate.gcs-visible,
//           .gcs-card.gcs-visible li {
//             opacity: 1;
//             animation: none;
//             transform: none;
//             filter: none;
//           }
//           .gcs-card,
//           .gcs-card li,
//           .gcs-card::after {
//             transition: none;
//           }
//           .gcs-card:hover,
//           .gcs-card:hover li {
//             transform: none;
//           }
//         }
//       `}</style>

//       {/* Heading */}
//       <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
//         <div className="gcs-animate mx-auto max-w-[850px] text-center">
//           <h2
//             className="text-center text-[26px] font-semibold capitalize leading-tight text-[#252525] sm:text-3xl sm:leading-[50px] md:text-4xl md:leading-[60px] lg:text-[38px] lg:leading-[60px]"
//             style={{ fontFamily: '"Libre Baskerville"' }}
//           >
//             Our Geriatric Care Services
//           </h2>

//           <p
//             className="
//               gcs-subtitle
//               mx-auto mt-4 w-full max-w-[850px]
//               text-center font-['Manrope']
//               font-normal leading-[normal]
//               text-[#252525]
//             "
//           >
//             We create a personalized care plan for your loved one that both
//             respects their wishes and provides the best quality of life
//             possible.
//           </p>
//         </div>
//       </div>

//       {/* Cards */}
//       <div className="mx-auto w-full max-w-[1600px] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-14">
//         {/* lg:pb-11 leaves room for the staggered (shifted-down) cards */}
//         <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch lg:gap-5 lg:pb-11">
//           {services.map(({ title, bg, text, items }, index) => (
//             // Wrapper handles the stagger so every card keeps the same height
//             <div
//               key={title}
//               className={`w-full sm:max-w-[240px] sm:justify-self-center ${
//                 index % 2 === 1 ? "lg:translate-y-11" : ""
//               }`}
//             >
//               <article
//                 className={`gcs-animate gcs-card-${index + 1} gcs-card flex h-full w-full flex-col rounded-[10px] px-5 py-6 shadow-sm ${bg} ${text}`}
//                 style={{ fontFamily: "Manrope" }}
//               >
//                 <h3
//                   className="text-[15px] font-medium tracking-wide sm:text-base"
//                   style={{ fontFamily: "Manrope" }}
//                 >
//                   {title}
//                 </h3>

//                 {/* Compact list: items sit close together, no stretching */}
//                 <ul
//                   className="mt-3 list-disc space-y-3 pl-4 marker:text-[9px]"
//                   style={{
//                     fontFamily: "Manrope",
//                     fontSize: "14px",
//                     fontStyle: "normal",
//                     fontWeight: 500,
//                     lineHeight: "normal",
//                   }}
//                 >
//                   {items.map((item) => (
//                     <li key={item}>{item}</li>
//                   ))}
//                 </ul>
//               </article>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default GeriatricCareServices;


import React, { useEffect, useRef, useState } from "react";

/**
 * Geriatric Care Services section (existing ECC Services component, updated)
 *
 * - All 12 client-provided services, each in its OWN card with name + description visible
 * - "Hospital Crisis Intervention and Discharge Planning" is the featured/primary service
 *   and is always visible
 * - Only the first 6 service cards show by default. A "Read more" link below them
 *   expands the remaining cards with an animation ("Show less" collapses them again)
 * - Each card keeps one of the ECC brand colours as a top accent
 * - Each card shows an icon related to its service (see ICONS, keyed by service id)
 * - Delivery classification is data-driven: set `delivery` on a service to
 *     "direct"   -> shows "Provided directly by ECC"
 *     "external" -> shows "Arranged with external providers"
 *   It is `null` everywhere below because the client has not confirmed the
 *   classification yet, so no badge is rendered. Nothing else needs to change
 *   once it is confirmed.
 */

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

// How many service cards are visible before "Read more" is clicked
const INITIAL_VISIBLE = 6;

const DELIVERY_LABELS = {
  direct: "Provided directly by ECC",
  external: "Arranged with external providers",
};

// ECC brand accent colours (same palette as before)
const BLUE = "#93A8D5";
const CORAL = "#D98F7A";
const YELLOW = "#FDE587";
const PURPLE = "#A99BB8";

// Featured, high-emphasis service
const FEATURED_SERVICE = {
  id: "hospital-crisis",
  name: "Hospital Crisis Intervention and Discharge Planning",
  description:
    "We provide support throughout hospitalization, communicate with the hospital team, advocate for the client, address discharge concerns, coordinate care arrangements, and follow through after discharge.",
  delivery: null, // "direct" | "external" | null (not yet confirmed)
};

// The remaining 11 services
const SERVICES = [
  {
    id: "assessments-care-planning",
    name: "Comprehensive Assessments and Personalized Care Planning",
    description:
      "We assess each client’s overall needs, circumstances, and care requirements, then develop a personalized care plan.",
    accent: BLUE,
    delivery: null,
  },
  {
    id: "medicaid-placement",
    name: "Long-Term Care Medicaid Assistance and Placement",
    description:
      "We help with Medicaid paperwork and supporting information, facility searches, Medicaid bed availability, referrals, admissions, and transitions into long-term care.",
    accent: YELLOW,
    delivery: null,
  },
  {
    id: "healthcare-advocacy",
    name: "Healthcare Advocacy and Medical Coordination",
    description:
      "We coordinate communication with healthcare providers, medical records, referrals, testing, and follow-up care.",
    accent: PURPLE,
    delivery: null,
  },
  {
    id: "appointments-transportation",
    name: "Medical Appointment Accompaniment and Transportation Coordination",
    description:
      "We accompany clients to medical appointments and help coordinate transportation arrangements.",
    accent: CORAL,
    delivery: null,
  },
  {
    id: "medication-support",
    name: "Medication Support",
    description:
      "We assist with medication reconciliation, setup by appropriate clinicians, refill coordination, and clarification with prescribers, pharmacies, and facility staff.",
    accent: CORAL,
    delivery: null,
  },
  {
    id: "home-care-oversight",
    name: "Home Care Arrangements and Caregiver Oversight",
    description:
      "We help coordinate home-care coverage needs, communicate with caregivers, review reports, and follow up on concerns.",
    accent: CORAL,
    delivery: null,
  },
  {
    id: "visits-facility-advocacy",
    name: "Ongoing Visits and Facility Advocacy",
    description:
      "We monitor changing care needs through ongoing visits, participate in care-plan meetings, and advocate for appropriate, respectful care.",
    accent: PURPLE,
    delivery: null,
  },
  {
    id: "memory-dementia",
    name: "Memory Changes and Dementia Support",
    description:
      "Guidance and care coordination support for individuals experiencing memory changes or dementia and their families.",
    accent: BLUE,
    delivery: null,
  },
  {
    id: "family-guidance",
    name: "Family Guidance, Caregiver Support, and Long-Distance Care Management",
    description:
      "We guide families, support caregivers, and coordinate care for family members who live at a distance.",
    accent: YELLOW,
    delivery: null,
  },
  {
    id: "ltc-insurance-benefits",
    name: "Long-Term Care Insurance and Benefits-Related Assistance",
    description:
      "We help clients and families understand and navigate long-term care insurance and related benefits.",
    accent: BLUE,
    delivery: null,
  },
  {
    id: "hospice-palliative",
    name: "Hospice and Palliative Care Coordination",
    description:
      "We help coordinate hospice and palliative care services, medical equipment, supplies, and relevant community resources.",
    accent: CORAL,
    delivery: null,
  },
];

const INITIAL_SERVICES = SERVICES.slice(0, INITIAL_VISIBLE);
const EXTRA_SERVICES = SERVICES.slice(INITIAL_VISIBLE);

/* ------------------------------------------------------------------ */
/* Icons (one per service, keyed by service id)                        */
/* ------------------------------------------------------------------ */

// Each entry is the inner SVG content; the <svg> wrapper lives in ServiceCard.
const ICONS = {
  // clipboard with checklist
  "assessments-care-planning": (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4" />
      <path d="M12 16h4" />
      <path d="M8 11h.01" />
      <path d="M8 16h.01" />
    </>
  ),
  // care facility / building
  "medicaid-placement": (
    <>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </>
  ),
  // stethoscope
  "healthcare-advocacy": (
    <>
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </>
  ),
  // car
  "appointments-transportation": (
    <>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
  // pill
  "medication-support": (
    <>
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </>
  ),
  // house
  "home-care-oversight": (
    <>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  // calendar with check (visits)
  "visits-facility-advocacy": (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </>
  ),
  // brain
  "memory-dementia": (
    <>
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
      <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
      <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
      <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
      <path d="M6 18a4 4 0 0 1-1.967-.516" />
      <path d="M19.967 17.484A4 4 0 0 1 18 18" />
    </>
  ),
  // family / group of people
  "family-guidance": (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  // shield with check (insurance / benefits)
  "ltc-insurance-benefits": (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  // leaf (comfort / palliative)
  "hospice-palliative": (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
};

// Fallback if a service id has no icon mapped: simple circle-check
const FALLBACK_ICON = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>
);

/* ------------------------------------------------------------------ */
/* Small reusable pieces                                               */
/* ------------------------------------------------------------------ */

// Renders only when the classification has been confirmed (delivery is set)
const DeliveryBadge = ({ delivery, variant = "light" }) => {
  const label = DELIVERY_LABELS[delivery];
  if (!label) return null;

  const styles =
    variant === "featured"
      ? "bg-white/15 text-white ring-1 ring-white/40"
      : "bg-[#F1F4FA] text-[#2D5CB0] ring-1 ring-[#2D5CB0]/20";

  return (
    <span
      className={`mt-4 inline-block self-start rounded-full px-3 py-1 text-[11px] font-semibold leading-4 ${styles}`}
    >
      {label}
    </span>
  );
};

/**
 * One card per service.
 * - `extra` cards live in the expandable area and animate in when it opens
 *   (they use their own animation because they are hidden on first load)
 * - the first cards use the scroll-reveal animation
 */
const ServiceCard = ({ service, index, extra = false }) => (
  <article
    className={`${
      extra ? "gcs-extra" : "gcs-animate"
    } gcs-tile group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#E3E8F3] bg-white p-5 min-[480px]:p-6 sm:w-[calc(50%-10px)] sm:p-7 lg:w-[calc(33.333%-14px)]`}
    style={
      extra
        ? { fontFamily: "Manrope", "--d": `${(index % 3) * 0.09 + 0.12}s` }
        : { fontFamily: "Manrope", animationDelay: `${(index % 3) * 0.12}s` }
    }
  >
    {/* brand-colour accent bar */}
    <span
      aria-hidden="true"
      className="gcs-bar absolute left-0 top-0 h-1.5 w-full"
      style={{ backgroundColor: service.accent }}
    />

    {/* icon badge — icon is specific to the service */}
    <span
      aria-hidden="true"
      className="gcs-icon mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
      style={{ backgroundColor: `${service.accent}40` }}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#2D5CB0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[service.id] ?? FALLBACK_ICON}
      </svg>
    </span>

    <h4 className="text-[16px] font-semibold leading-snug text-[#252525] min-[480px]:text-[17px] sm:text-[18px]">
      {service.name}
    </h4>

    <p className="mt-3 text-[14px] font-normal leading-[1.7] text-[#252525]/75 min-[480px]:text-[14.5px]">
      {service.description}
    </p>

    <DeliveryBadge delivery={service.delivery} />
  </article>
);

const FeaturedServiceCard = ({ service }) => (
  <article
    className="gcs-animate gcs-card relative overflow-hidden rounded-[18px] bg-gradient-to-br from-[#2D5CB0] to-[#234a8f] px-5 py-7 text-white shadow-lg min-[480px]:px-6 min-[480px]:py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12"
    style={{ fontFamily: "Manrope" }}
  >
    {/* decorative glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-24 left-10 h-52 w-52 rounded-full bg-[#93A8D5]/30 blur-3xl"
    />

    <div className="relative grid grid-cols-1 items-center gap-4 md:grid-cols-[1.1fr_1fr] md:gap-12">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider ring-1 ring-white/30">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FDE587]" />
          Core ECC Service
        </span>
        <h3
          className="mt-4 text-[22px] leading-[1.3] min-[480px]:text-[24px] sm:text-[28px] lg:text-[32px]"
          style={{ fontFamily: '"Libre Baskerville", serif', fontWeight: 600 }}
        >
          {service.name}
        </h3>
        <DeliveryBadge delivery={service.delivery} variant="featured" />
      </div>

      <p className="text-[14.5px] font-medium leading-[25px] text-white/95 min-[480px]:text-[15px] sm:text-[16px] sm:leading-[28px] md:border-l md:border-white/25 md:pl-10">
        {service.description}
      </p>
    </div>
  </article>
);

const ChevronDown = () => (
  <svg
    className="gcs-chevron"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const GeriatricCareServices = () => {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll(".gcs-animate");
    if (!elements || elements.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("gcs-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gcs-visible");
          }
        });
      },
      { threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleExpanded = () => {
    const next = !expanded;
    setExpanded(next);

    // When collapsing, bring the top of the list back into view so the visitor isn't lost
    if (!next) {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      listRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="geriatric-care-services"
      ref={sectionRef}
      className="w-full scroll-mt-[72px] bg-gradient-to-b from-white via-[#F6F7FB] to-white"
    >
      <style>{`
        /* ---------- Entrance (animation-based so hover transitions stay independent) ---------- */
        .gcs-animate {
          opacity: 0;
        }

        .gcs-animate.gcs-visible {
          opacity: 1;
          animation: gcs-rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes gcs-rise {
          from {
            opacity: 0;
            transform: translateY(36px) scale(0.98);
            filter: blur(4px);
          }
        }

        @keyframes gcs-extra-in {
          from {
            opacity: 0;
            transform: translateY(32px) scale(0.96);
            filter: blur(4px);
          }
        }

        @keyframes gcs-bob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(3px); }
        }

        /* ---------- Featured card ---------- */
        .gcs-card {
          transition:
            transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.5s ease;
        }
        .gcs-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            transparent 30%,
            rgba(255, 255, 255, 0.18) 50%,
            transparent 70%
          );
          transform: translateX(-120%);
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        /* ---------- Service cards ---------- */
        .gcs-tile {
          -webkit-tap-highlight-color: transparent;
          box-shadow: 0 2px 14px -6px rgba(45, 92, 176, 0.14);
          transition:
            transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.5s ease,
            border-color 0.3s ease;
        }
        .gcs-bar {
          transition: height 0.35s ease;
        }
        .gcs-icon {
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Hover effects only on devices that really hover (no sticky hover on touch) */
        @media (hover: hover) and (pointer: fine) {
          .gcs-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 28px 50px -16px rgba(45, 92, 176, 0.5);
          }
          .gcs-card:hover::after {
            transform: translateX(120%);
          }
          .gcs-tile:hover {
            transform: translateY(-6px);
            border-color: rgba(45, 92, 176, 0.35);
            box-shadow: 0 22px 40px -16px rgba(45, 92, 176, 0.35);
          }
          .gcs-tile:hover .gcs-bar {
            height: 0.5rem;
          }
          .gcs-tile:hover .gcs-icon {
            transform: scale(1.1) rotate(-4deg);
          }
        }

        /* ---------- Expandable area ("Read more") ---------- */
        .gcs-collapse {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          visibility: hidden;
          transition:
            grid-template-rows 0.75s cubic-bezier(0.16, 1, 0.3, 1),
            opacity 0.5s ease,
            visibility 0s linear 0.75s;
        }
        .gcs-collapse[data-open="true"] {
          grid-template-rows: 1fr;
          opacity: 1;
          visibility: visible;
          transition:
            grid-template-rows 0.75s cubic-bezier(0.16, 1, 0.3, 1),
            opacity 0.5s ease 0.1s,
            visibility 0s;
        }
        /* inner box clips the animation; padding/negative margin keeps hover shadows visible */
        .gcs-collapse-inner {
          min-height: 0;
          overflow: hidden;
          margin: 0 -12px -14px;
          padding: 0 12px 14px;
        }

        /* extra cards: hidden until the area opens, then rise in one after another */
        .gcs-extra {
          opacity: 0;
        }
        .gcs-collapse[data-open="true"] .gcs-extra {
          opacity: 1;
          animation: gcs-extra-in 0.7s cubic-bezier(0.16, 1, 0.3, 1) var(--d, 0.1s) backwards;
        }

        /* ---------- Read more link ---------- */
        .gcs-more-btn {
          -webkit-tap-highlight-color: transparent;
          background: none;
          border: 0;
          cursor: pointer;
          transition: color 0.3s ease, transform 0.3s ease;
        }
        .gcs-more-text {
          text-decoration: underline;
          text-decoration-thickness: 1.5px;
          text-underline-offset: 6px;
          transition: text-decoration-thickness 0.3s ease, text-underline-offset 0.3s ease;
        }
        .gcs-more-btn:active {
          transform: scale(0.97);
        }
        .gcs-chevron {
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gcs-more-btn[aria-expanded="true"] .gcs-chevron {
          transform: rotate(180deg);
        }
        .gcs-more-btn:focus-visible .gcs-more-text {
          text-decoration-thickness: 2.5px;
        }
        @media (hover: hover) and (pointer: fine) {
          .gcs-more-btn:hover {
            color: #234a8f;
          }
          .gcs-more-btn:hover .gcs-more-text {
            text-decoration-thickness: 2.5px;
            text-underline-offset: 8px;
          }
          .gcs-more-btn[aria-expanded="false"]:hover .gcs-chevron {
            animation: gcs-bob 0.9s ease-in-out infinite;
          }
        }

        /* Subtitle: 850px max width, 24px font on desktop -> wraps into 2 balanced lines */
        .gcs-subtitle {
          font-size: 15px;
          text-wrap: balance;
        }
        @media (min-width: 480px) {
          .gcs-subtitle {
            font-size: 16px;
          }
        }
        @media (min-width: 640px) {
          .gcs-subtitle {
            font-size: 20px;
          }
        }
        @media (min-width: 1024px) {
          .gcs-subtitle {
            font-size: 24px;
          }
        }

        /* ---------- Reduced motion ---------- */
        @media (prefers-reduced-motion: reduce) {
          .gcs-animate,
          .gcs-animate.gcs-visible {
            opacity: 1;
            animation: none;
            transform: none;
            filter: none;
          }
          .gcs-collapse,
          .gcs-collapse[data-open="true"] {
            transition: none;
          }
          .gcs-collapse[data-open="true"] .gcs-extra {
            animation: none;
          }
          .gcs-card,
          .gcs-card::after,
          .gcs-tile,
          .gcs-bar,
          .gcs-icon,
          .gcs-more-btn,
          .gcs-more-text,
          .gcs-chevron {
            transition: none;
          }
          .gcs-card:hover,
          .gcs-tile:hover,
          .gcs-more-btn:hover,
          .gcs-more-btn:active {
            transform: none;
          }
          .gcs-more-btn:hover .gcs-chevron {
            animation: none;
          }
        }
      `}</style>

      {/* Heading */}
      <div className="mx-auto max-w-6xl px-4 pt-10 min-[480px]:pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="gcs-animate mx-auto max-w-[850px] text-center">
          <h2
            className="text-center text-[24px] font-semibold capitalize leading-tight text-[#252525] min-[400px]:text-[26px] sm:text-3xl sm:leading-[50px] md:text-4xl md:leading-[60px] lg:text-[38px] lg:leading-[60px]"
            style={{ fontFamily: '"Libre Baskerville"' }}
          >
            Our Geriatric Care Services
          </h2>

          <p
            className="
              gcs-subtitle
              mx-auto mt-4 w-full max-w-[850px]
              text-center font-['Manrope']
              font-normal leading-[normal]
              text-[#252525]
            "
          >
            We create a personalized care plan for your loved one that both
            respects their wishes and provides the best quality of life
            possible.
          </p>
        </div>
      </div>

      {/* Featured service + service cards */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-12 pt-8 min-[480px]:pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-14">
        <FeaturedServiceCard service={FEATURED_SERVICE} />

        {/* First cards: always visible. scroll-mt keeps the top visible when collapsing */}
        <div
          ref={listRef}
          className="mt-5 flex scroll-mt-[88px] flex-wrap justify-center gap-4 sm:mt-8 sm:gap-5"
        >
          {INITIAL_SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Remaining cards: expand / collapse */}
        <div
          id="gcs-extra-cards"
          className="gcs-collapse"
          data-open={expanded}
          aria-hidden={!expanded}
        >
          <div className="gcs-collapse-inner">
            <div className="flex flex-wrap justify-center gap-4 pt-4 sm:gap-5 sm:pt-5">
              {EXTRA_SERVICES.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={index}
                  extra
                />
              ))}
            </div>
          </div>
        </div>

        {/* Read more / Show less (text link) */}
        <div className="mt-6 flex justify-center sm:mt-8">
          <button
            type="button"
            onClick={toggleExpanded}
            aria-expanded={expanded}
            aria-controls="gcs-extra-cards"
            className="gcs-more-btn inline-flex min-h-[44px] items-center justify-center gap-2 px-3 text-[15px] font-semibold text-[#2D5CB0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] focus-visible:ring-offset-2 sm:text-base"
            style={{ fontFamily: "Manrope" }}
          >
            <span className="gcs-more-text">
              {expanded ? "Show less" : "Read more"}
            </span>
            <ChevronDown />
          </button>
        </div>
      </div>
    </section>
  );
};

export default GeriatricCareServices;