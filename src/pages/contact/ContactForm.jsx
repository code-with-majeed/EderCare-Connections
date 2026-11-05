import React, { useState } from "react";
import useInView from "../../hooks/useInView";
import { postContact } from "../../lib/api";

/**
 * ContactForm: "Contact Information" card + message form.
 * Fully responsive (mobile -> large desktop) with scroll-triggered animations.
 *
 * Sizes at lg and up are the reference image measurements scaled x1.75:
 *  - panel 1122 x ~605, padding 24, radius 24
 *  - info card 471 x 557, radius 20
 *  - form column ~509 wide, inputs 42px tall, textarea 124px, button 51px
 *
 * Fonts (add once in index.html if missing):
 * <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Manrope:wght@400;500;600&family=Poppins:wght@400;500&display=swap" rel="stylesheet">
 *
 * No extra dependencies. Animations are CSS only and respect
 * `prefers-reduced-motion`.
 */

const animationStyles = `
/* ---- Scroll reveal: elements start hidden, show when section is in view ---- */
.cf-item {
  opacity: 0;
  transform: translate3d(0, 28px, 0);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0s);
  will-change: opacity, transform;
}
.cf-item.cf-from-left  { transform: translate3d(-40px, 0, 0); }
.cf-item.cf-from-right { transform: translate3d(40px, 0, 0); }
.cf-item.cf-scale      { transform: scale(0.94) translate3d(0, 20px, 0); }

.cf-visible .cf-item {
  opacity: 1;
  transform: none;
}

/* ---- Ambient loops for decorative circles ---- */
@keyframes cf-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%      { transform: translate3d(0, -10px, 0); }
}
@keyframes cf-float-alt {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50%      { transform: translate3d(6px, 8px, 0) scale(1.05); }
}
@keyframes cf-pulse-ring {
  0%   { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.55); }
  70%  { box-shadow: 0 0 0 14px rgba(255, 255, 255, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
}
@keyframes cf-pop {
  0%   { opacity: 0; transform: translate3d(0, 8px, 0) scale(0.98); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
@keyframes cf-spin {
  to { transform: rotate(360deg); }
}

.cf-float     { animation: cf-float 6s ease-in-out infinite; }
.cf-float-alt { animation: cf-float-alt 8s ease-in-out infinite; }
.cf-pulse     { animation: cf-pulse-ring 2.6s ease-out infinite; }
.cf-status    { animation: cf-pop 0.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
.cf-spinner   { animation: cf-spin 0.8s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  .cf-item, .cf-item.cf-from-left, .cf-item.cf-from-right, .cf-item.cf-scale {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .cf-float, .cf-float-alt, .cf-pulse, .cf-status, .cf-spinner {
    animation: none !important;
  }
}
`;

const PhoneIcon = () => (
  <svg
    className="h-5 w-5 text-[#2D5CB0] lg:h-6 lg:w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    <path d="M14.05 2a9 9 0 0 1 8 7.94" />
    <path d="M14.05 6A5 5 0 0 1 18 10" />
  </svg>
);

const PinIcon = () => (
  <svg
    className="h-5 w-5 text-[#8aa1cf] lg:h-6 lg:w-6"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

/* Mobile inputs use 16px text to prevent iOS zoom-on-focus; touch targets >= 44px. */
const inputClass =
  "h-[46px] w-full rounded-full border border-gray-500/70 bg-transparent px-4 font-['Manrope',sans-serif] text-[16px] font-normal leading-normal text-black placeholder:text-[#767676] transition-all duration-300 hover:border-[#2D5CB0]/60 focus:border-[#2D5CB0] focus:bg-white/60 focus:outline-none focus:ring-2 focus:ring-[#2D5CB0]/20 sm:px-5 lg:h-[42px] lg:text-[14px]";

const labelClass =
  "mb-[6px] block font-['Manrope',sans-serif] text-[15px] font-medium leading-normal text-[#252525] sm:text-[16px] lg:mb-[7px] lg:text-[18px]";

const iconBubbleClass =
  "flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:scale-110 lg:h-[58px] lg:w-[58px]";

const initialValues = { name: "", email: "", phone: "", message: "", company: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [sectionRef, visible] = useInView({ threshold: 0.12 });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await postContact(values);

      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
    }
  };

  /* Helper so every animated element sets its own stagger delay. */
  const delay = (s) => ({ "--d": `${s}s` });

  return (
    <section
      ref={sectionRef}
      className={`${
        visible ? "cf-visible" : ""
      } overflow-x-hidden px-4 pb-10 pt-8 font-['Manrope',sans-serif] text-black sm:px-6 md:pb-14 md:pt-10 lg:px-10 lg:pb-16 lg:pt-[34px]`}
    >
      <style>{animationStyles}</style>

      {/* Outer panel */}
      <div
        className="cf-item cf-scale mx-auto w-full max-w-[1122px] rounded-[16px] bg-[#f2f5fa] p-3 sm:p-4 md:rounded-[20px] lg:rounded-[24px] lg:p-6"
        style={delay(0)}
      >
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-[minmax(0,471fr)_minmax(0,509fr)] md:items-center md:gap-6 lg:gap-[60px]">
          {/* Left: contact information card */}
          <div
            className="cf-item cf-from-left relative min-h-[360px] self-stretch overflow-hidden rounded-[14px] bg-[#8aa1cf] px-5 pb-28 pt-7 text-white sm:min-h-[400px] sm:px-8 sm:pt-9 md:min-h-[480px] md:px-7 md:pb-10 lg:min-h-[557px] lg:rounded-[20px] lg:px-[37px] lg:pt-[40px]"
            style={delay(0.15)}
          >
            <h2
              className="cf-item w-full font-['Libre_Baskerville'] text-[20px] font-normal leading-[28px] text-white sm:text-[22px] lg:text-[24px] lg:leading-[34px]"
              style={delay(0.35)}
            >
              Contact Information
            </h2>

            <p
              className="cf-item mt-3 max-w-[300px] font-['Manrope',sans-serif] text-[14px] font-medium leading-[24px] text-white sm:max-w-[340px] sm:text-[15px] lg:mt-[14px] lg:max-w-[390px] lg:text-[16px] lg:leading-[28px]"
              style={delay(0.45)}
            >
              Get started with eldercare and get&nbsp; in touch with us today.
            </p>

            {/* Contact rows */}
            <ul className="mt-8 flex flex-col gap-5 sm:mt-10 lg:mt-[72px] lg:gap-[28px]">
              <li
                className="cf-item group flex items-center gap-3 lg:gap-[14px]"
                style={delay(0.6)}
              >
                <span className={`${iconBubbleClass} cf-pulse`}>
                  <PhoneIcon />
                </span>
                <a
                  href="tel:5404194387"
                  className="font-['Poppins',sans-serif] text-[16px] font-normal leading-[24px] text-white transition-opacity duration-300 hover:opacity-80 focus:outline-none focus-visible:underline lg:text-[18px]"
                >
                  540-419-4387
                </a>
              </li>

              <li
                className="cf-item group flex items-center gap-3 lg:gap-[14px]"
                style={delay(0.75)}
              >
                <span className={iconBubbleClass}>
                  <PinIcon />
                </span>
                <address className="font-['Poppins',sans-serif] text-[15px] font-normal leading-[24px] text-white not-italic sm:text-[16px] lg:text-[18px] lg:leading-[28px]">
                  P.O. Box 7283
                  <br />
                  Fredericksburg, VA 22404
                </address>
              </li>
            </ul>

            {/* Decorative circles */}
            <span
              aria-hidden="true"
              className="cf-float absolute -right-[10px] bottom-[84px] h-[56px] w-[56px] rounded-full bg-[#e6e6e6] sm:h-[64px] sm:w-[64px] md:bottom-[96px] lg:bottom-auto lg:-right-[30px] lg:top-[406px] lg:h-[80px] lg:w-[80px]"
            />
            <span
              aria-hidden="true"
              className="cf-float-alt absolute -left-[16px] bottom-[10px] h-[44px] w-[44px] rounded-full bg-[#e6e6e6] sm:h-[52px] sm:w-[52px] lg:-left-[44px] lg:bottom-[9px] lg:h-[63px] lg:w-[63px]"
            />
            <span
              aria-hidden="true"
              className="cf-float absolute -bottom-[44px] left-[52%] h-[110px] w-[110px] rounded-full bg-[#2D5CB0] [animation-delay:-2s] md:left-[48%] lg:-bottom-[63px] lg:left-[250px] lg:h-[160px] lg:w-[160px]"
            />
          </div>

          {/* Right: form */}
          <form
            onSubmit={handleSubmit}
            className="relative w-full px-1 pb-1 sm:px-2 md:pr-2 lg:pr-[58px]"
          >
            {/* Honeypot: hidden from users, left empty by humans */}
            <div className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden">
              <input
                type="text"
                name="company"
                value={values.company}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-4 lg:space-y-[18px]">
              <div className="cf-item cf-from-right" style={delay(0.3)}>
                <label htmlFor="name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  maxLength={100}
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              <div className="cf-item cf-from-right" style={delay(0.4)}>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={150}
                  value={values.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={inputClass}
                />
              </div>

              <div className="cf-item cf-from-right" style={delay(0.5)}>
                <label htmlFor="phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  value={values.phone}
                  onChange={handleChange}
                  placeholder="Enter Phone"
                  className={inputClass}
                />
              </div>

              <div className="cf-item cf-from-right" style={delay(0.6)}>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  maxLength={3000}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Write Message"
                  className="h-[120px] w-full resize-none rounded-[16px] border border-gray-500/70 bg-transparent px-4 py-3 font-['Manrope',sans-serif] text-[16px] font-normal leading-normal text-black placeholder:text-[#767676] transition-all duration-300 hover:border-[#2D5CB0]/60 focus:border-[#2D5CB0] focus:bg-white/60 focus:outline-none focus:ring-2 focus:ring-[#2D5CB0]/20 sm:px-5 lg:h-[124px] lg:rounded-[18px] lg:py-4 lg:text-[14px]"
                />
              </div>
            </div>

            <div className="cf-item" style={delay(0.75)}>
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-5 flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2D5CB0] text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#234a8f] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5CB0] focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 lg:mt-[30px] lg:h-[51px] lg:text-[16px]"
              >
                {status === "sending" && (
                  <span
                    aria-hidden="true"
                    className="cf-spinner inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white"
                  />
                )}
                {status === "sending" ? "Sending..." : "Submit"}
              </button>
            </div>

            <div aria-live="polite" className="mt-3 min-h-[20px] text-sm">
              {status === "success" && (
                <p key="success" className="cf-status text-green-700">
                  Thank you! We&apos;ll be in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p key="error" className="cf-status text-red-600">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}