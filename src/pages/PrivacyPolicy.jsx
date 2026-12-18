import React from "react";
import { Link } from "react-router-dom";
import Seo from "../seo/Seo";

const policySections = [
  {
    title: "Information we may collect",
    paragraphs: [
      "When you contact ElderCare Connections or request a consultation, you may choose to share details such as your name, email address, phone number, preferred contact time, and the general support you are looking for.",
      "You may also share information about an older adult’s care needs, living situation, or family support network. Please only provide details that are relevant to your request.",
    ],
  },
  {
    title: "How information may be used",
    paragraphs: [
      "Sample use cases include responding to questions, arranging consultations, understanding the services a family is interested in, and improving the information and resources on this website.",
      "We would use contact details to follow up about a request you submitted, not to send unrelated messages. You can ask us to stop nonessential communications at any time.",
    ],
  },
  {
    title: "Sharing and safeguarding",
    paragraphs: [
      "ElderCare Connections does not sell personal information. In a real policy, this section should explain whether information is shared with service providers who help operate the website or deliver requested services, and how those providers are expected to protect it.",
      "Please do not send payment details, passwords, or urgent medical information through this website. This site is not an emergency service or a substitute for medical care.",
    ],
  },
  {
    title: "Your choices and information requests",
    paragraphs: [
      "You may contact us to ask what contact information you have provided, request a correction, or ask us to remove information when appropriate. We may need to retain some records where required for legitimate business or legal reasons.",
      "Browser settings can be used to manage cookies. If the website uses analytics or other optional technologies, the final policy should describe them and the choices available to visitors.",
    ],
  },
  {
    title: "Updates to this notice",
    paragraphs: [
      "This sample notice may be revised as ElderCare Connections services and website features change. The published version should include its effective date and a way to contact the organization with privacy questions.",
    ],
  },
];

const PrivacyPolicy = () => (
  <div className="font-['Manrope',sans-serif] text-slate-800">
    <Seo path="/privacy/" />
    <header className="relative overflow-hidden bg-gradient-to-br from-[#F1F4FA] via-[#F6F7FB] to-[#F8F8F4]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#2D5CB0]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#fdc614]/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#2D5CB0]">
          ElderCare Connections
        </p>
        <h1 className="font-['Libre_Baskerville',Georgia,serif] text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
          Privacy Policy
        </h1>
        <span
          aria-hidden="true"
          className="mt-5 block h-1 w-20 rounded-full bg-[#2D5CB0]"
        />
        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
          Your trust matters when you are looking for support for yourself or
          someone you love. This page outlines how information may be handled
          when you visit our website or reach out to our team.
        </p>
        <p className="mt-4 inline-flex rounded-full border border-[#2D5CB0]/15 bg-white/80 px-4 py-2 text-sm font-medium text-[#234a8f] shadow-sm">
          Sample policy content · Last updated October 2026
        </p>
      </div>
    </header>

    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-8 rounded-2xl border border-[#2D5CB0]/15 bg-[#F1F4FA] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#234a8f]">
          Please review before publishing
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-700 sm:text-base">
          This is placeholder copy for the ElderCare Connections website, not
          legal advice or a finalized privacy notice. Confirm it reflects your
          actual practices and have it reviewed before relying on it.
        </p>
      </div>

      <div className="space-y-5">
        {policySections.map((section, index) => (
          <section
            key={section.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_28px_-20px_rgba(30,58,100,0.35)] sm:p-7"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2D5CB0]/10 text-sm font-bold text-[#2D5CB0]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600 sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-[#2D5CB0] p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <div>
          <h2 className="text-xl font-bold">Questions about privacy?</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/85 sm:text-base">
            Get in touch with our team and we’ll be glad to help direct your
            question.
          </p>
        </div>
        <Link
          to="/contact/"
          className="mt-5 inline-flex shrink-0 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#234a8f] transition hover:bg-[#F1F4FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2D5CB0] sm:mt-0"
        >
          Contact our team
        </Link>
      </div>
    </main>
  </div>
);

export default PrivacyPolicy;
