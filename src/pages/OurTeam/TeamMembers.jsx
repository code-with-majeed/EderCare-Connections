import React from "react";
import useInView from "../../hooks/useInView";

// Replace these with your real image files
import rachel from "../../assets/Images/rachel1.png";
import lauren from "../../assets/Images/rachel2.png";
import katy from "../../assets/Images/rachel3.png";
import koren from "../../assets/Images/rachel4.png";

// Full class names are written out so Tailwind can detect them
const members = [
  {
    name: "Rachel Picon, LMSW, ACM-SW",
    image: rachel,
    bio: "Rachel Picon is a dedicated geriatric care manager with extensive experience in serving the aging community. A graduate of George Mason University with a clinical concentration in Adults and Healthy Aging, Rachel has worked in Adult Protective Services and hospital case management in Fredericksburg. She has a deep passion for caring for the elderly, ensuring they receive the support, dignity, and compassion they deserve as they navigate their healthcare needs. Rachel is known for her compassionate approach, keen problem-solving skills, and ability to find innovative solutions that enhance the quality of life for her clients.",
    side: "left",
    card: "bg-[#FFF8DC]",
    width: "md:w-[91%] md:self-start",
    border: "border-[#F5C400]",
  },
  {
    name: "Lauren Furrow, RN",
    image: lauren,
    bio: "Lauren Furrow RN brings a decade of diverse nursing experience to Elder Care Connections. Her background includes emergency room nursing, travel nursing during the COVID-19 pandemic, and, most recently, hospital-based case management. This passion is deeply personal, as she cherishes the time she spends caring for her own grandmother. Lauren is set to graduate with her Bachelor of Science in Nursing from the University of Virginia this May and will be starting Nurse Practitioner school in the fall to further expand her ability to serve patients and their families.",
    side: "right",
    card: "bg-[#F8E9E6]",
    width: "md:w-[87%] md:self-end",
    border: "border-[#C8321E]",
  },
  {
    name: "Katy Brooks Perry, BSW, ACM-SW",
    image: katy,
    bio: "Katy Brooks Perry, BSW, ACM-SW is a lifelong resident of the Fredericksburg area, deeply rooted in her community and passionate about helping others. She graduated with honors from Virginia Commonwealth University, earning a Bachelor's degree in Social Work. With over six years of experience at the Department of Social Services, Katy has dedicated her career to supporting vulnerable populations. She also brings nearly a decade of hospital case management experience, combining compassion and expertise to guide individuals and families through complex healthcare and social systems.",
    side: "left",
    card: "bg-[#F3F4F9]",
    width: "md:w-[89%] md:self-start",
    border: "border-[#8FA6D6]",
  },
  {
    name: "Koren Siverston, RN",
    image: koren,
    bio: "With over 12 years of nursing experience, Koren brings a deep commitment to advocacy, education, and patient-centered care. She began her career in maternal-newborn nursing, supporting women through labor, delivery, and early motherhood. During the COVID-19 pandemic, Koren felt a calling to broaden her impact, which led her into case management where she now walks alongside vulnerable adults, helping them navigate complex health challenges with compassion and clarity. In addition to her clinical work, Koren shares her knowledge and heart with the next generation of caregivers as a nursing instructor at a local college. Her warmth, wisdom, and unwavering belief in holistic, patient-focused care make her a trusted advocate, dedicated mentor, and inspiring nurse.",
    side: "right",
    card: "bg-[#EEEDF2]",
    width: "md:w-[88%] md:self-end",
    border: "border-[#6B4C9A]",
  },
];

const MemberCard = ({ member }) => {
  const isRight = member.side === "right";
  const [ref, inView] = useInView({ threshold: 0.12 });

  // Hidden state: slides up on mobile, slides in from its own side on md+
  const hiddenState = `opacity-0 translate-y-10 ${
    isRight ? "md:translate-x-16" : "md:-translate-x-16"
  } md:translate-y-0`;
  const visibleState = "opacity-100 translate-x-0 translate-y-0";

  return (
    // Outer wrapper handles layout width + scroll reveal
    <div
      ref={ref}
      className={`w-full transform-gpu transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
        member.width
      } ${inView ? visibleState : hiddenState}`}
    >
      {/* Inner article handles hover effects */}
      <article
        className={`group flex w-full flex-col items-center gap-5 rounded-2xl px-5 py-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none sm:px-6 md:items-center md:gap-7 md:px-6 md:py-7 ${
          isRight ? "md:flex-row-reverse" : "md:flex-row"
        } ${member.card}`}
      >
        {/* Photo */}
        <div
          className={`h-[120px] w-[120px] shrink-0 overflow-hidden rounded-full border-[3px] bg-white transition-all duration-700 ease-out motion-reduce:transition-none sm:h-[132px] sm:w-[132px] md:h-[152px] md:w-[152px] ${
            member.border
          } ${inView ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
          style={{ transitionDelay: inView ? "150ms" : "0ms" }}
        >
          {/* Top anchored so the head/hair is never cut off */}
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full origin-top object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none"
            loading="lazy"
          />
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1 text-center md:text-left">
          <h3
            className={`font-['Manrope'] text-[20px] font-medium leading-[30px] text-black transition-all duration-700 ease-out motion-reduce:transition-none sm:text-[22px] sm:leading-[32px] md:text-[24px] md:leading-[38px] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: inView ? "250ms" : "0ms" }}
          >
            {member.name}
          </h3>

          {/* Animated underline accent */}
          <span
            aria-hidden="true"
            className={`mx-auto mt-2 block h-[3px] rounded-full transition-all duration-700 ease-out motion-reduce:transition-none md:mx-0 ${
              inView ? "w-14 opacity-60" : "w-0 opacity-0"
            } ${
              member.border === "border-[#F5C400]"
                ? "bg-[#2D5CB0]"
                : `bg-current ${member.border.replace("border-", "text-")}`
            }`}
            style={{ transitionDelay: inView ? "450ms" : "0ms" }}
          />

          <p
            className={`mt-3 font-['Manrope'] text-[15px] font-normal leading-[24px] text-black transition-all duration-700 ease-out motion-reduce:transition-none sm:text-[16px] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: inView ? "350ms" : "0ms" }}
          >
            {member.bio}
          </p>
        </div>
      </article>
    </div>
  );
};

const TeamMembers = () => {
  return (
    <section className="w-full overflow-hidden bg-white py-10 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:gap-8 lg:px-8">
        {members.map((member) => (
          <MemberCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
};

export default TeamMembers;