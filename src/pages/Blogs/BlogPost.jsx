import React, { useMemo, useState } from "react";
import useInView from "../../hooks/useInView";

// Replace these with your real image files
import post1 from "../../assets/Images/blogp1.png"; // large circle (couple, standing)
import post2 from "../../assets/Images/pakistani.jpg";
import post3 from "../../assets/Images/blogp3.png";
import post11 from "../../assets/Images/nygerian5.jpg";
import post4 from "../../assets/Images/blogp4.png";
import post5 from "../../assets/Images/blogp5.png";
import post6 from "../../assets/Images/nygerian7.jpg";
import post7 from "../../assets/Images/nygerian2.jpg";
import post8 from "../../assets/Images/nygerian3.jpg";
import post9 from "../../assets/Images/nygerian6.jpg";
import post10 from "../../assets/Images/nygerian4.jpg";

import avatar1 from "../../assets/Images/avatar1.jpg";
import avatar2 from "../../assets/Images/avatar2.png";
import avatar3 from "../../assets/Images/avatar.jpg";

const TABS = ["Latest Articles", "Caregiving", "Healthy Living", "Medical Care", "Aging"];

// Full class names are written out so Tailwind can detect them
const CATEGORY_STYLES = {
  Caregiving: "bg-[#C8321E] text-white",
  "Healthy Living": "bg-[#8FA6D6] text-white",
  "Medical Care": "bg-[#F5C400] text-black",
  Aging: "bg-[#5E3A87] text-white",
};

const AUTHOR = "Valerie Hopson-Bell";

// Used when a post has no excerpt, so cards are never blank
const DEFAULT_EXCERPT =
  "Practical insights, personal stories, and helpful guidance for caregivers and families navigating the journey of aging with confidence and compassion. Read the full article to learn more....";

// Default focal point for every image (keeps faces visible).
// Override per post with `imagePosition`, e.g. "center top", "center 20%", "50% 0%".
const DEFAULT_IMAGE_POSITION = "center top";

const posts = [
  {
    id: 1,
    category: "Caregiving",
    title: "Getting Ready for our Old Age",
    excerpt:
      "There are moments in our lives, milestones that remind us of our mortality. Birthdays, first jobs, new careers, marriages, starting a family, and sadly the death of our parents. Some milestones our uniquely our own. Others are the milestones we share with those we love. A child's first birthday, high school graduation, buy....",
    image: post1,
    author: AUTHOR,
    avatar: avatar1,
    date: "21 jan, 2025",
  },
  {
    id: 2,
    category: "Healthy Living",
    title: "Managing Caregiver Guilt",
    excerpt:
      "Caregiving is an act of love, yet it often comes with a heavy load of guilt. Many caregivers feel they are never doing enough, no matter how much time and energy they give. Understanding where this guilt comes from is the first step toward letting it go and caring for yourself too....",
    image: post2,
    imagePosition: "center top", // keeps her face visible
    author: AUTHOR,
    avatar: avatar2,
    date: "21 jan, 2025",
  },

  {
    id: 11,
    category: "Medical Care",
    title: "Questions to Ask Your Doctor",
    excerpt:
      "Doctor visits can feel rushed, and it is easy to leave with questions unanswered. Going in prepared with a short list of questions about diagnosis, treatment options, medications, and next steps helps you and your loved ones get the most out of every appointment....",
    image: post11,
    author: AUTHOR,
    avatar: avatar2,
    date: "21 jan, 2025",
  },
  {
    id: 5,
    category: "Caregiving",
    title: "What is Aging in Place?",
    excerpt:
      "Most people prefer to stay in their own homes as they grow older. Aging in place means living safely and independently in your home and community, with the right support, home changes, and services in place to make that possible....",
    image: post5,
    author: AUTHOR,
    avatar: avatar1,
    date: "21 jan, 2025",
  },
  {
    id: 6,
    category: "Healthy Living",
    title: "The Aging Journey",
    excerpt:
      "Aging is a journey with many chapters, each bringing new challenges and new joys. With the right mindset, healthy habits, and a strong support system, the later years can be some of the most meaningful and fulfilling of our lives....",
    image: post6,
    imagePosition: "center 10%", // close-up portrait: show full head and face
    author: AUTHOR,
    avatar: avatar2,
    date: "21 jan, 2025",
  },
  {
    id: 7,
    category: "Medical Care",
    title: "Don't Underestimate the Y",
    excerpt:
      "Staying physically active is one of the best things we can do for our health as we age. Community fitness centers offer more than exercise: they provide connection, routine, and encouragement that support both body and mind....",
    image: post7,
    author: AUTHOR,
    avatar: avatar2,
    date: "21 jan, 2025",
  },
  
  {
    id: 3,
    category: "Medical Care",
    title: "Ageism and Elderspeak",
    excerpt:
      "The way we speak to older adults matters. Elderspeak, a patronizing style of communication, can quietly undermine dignity and independence. Learn how to spot it and how to communicate with respect instead....",
    image: post3,
    author: AUTHOR,
    avatar: avatar3,
    date: "21 jan, 2025",
  },
  {
    id: 8,
    category: "Aging",
    title: "Managing Caregiver Guilt",
    excerpt:
      "Guilt is one of the most common emotions among family caregivers. Learning to recognize it, talk about it, and set realistic expectations can make a world of difference for both you and the person you care for....",
    image: post8,
    author: AUTHOR,
    avatar: avatar3,
    date: "21 jan, 2025",
  },
  {
    id: 9,
    category: "Aging",
    title: "Staying Active After Sixty",
    excerpt:
      "Movement does not have to mean intense workouts. Walking, stretching, gardening, and light strength training can keep you strong, balanced, and independent well beyond sixty....",
    image: post9,
    author: AUTHOR,
    avatar: avatar1,
    date: "21 jan, 2025",
  },
  {
    id: 10,
    category: "Caregiving",
    title: "Caring for a Loved One with Dementia",
    excerpt:
      "Caring for someone with dementia calls for patience, routine, and a great deal of compassion. Understanding how the disease changes behavior and communication can help you respond with calm and confidence....",
    image: post10,
    author: AUTHOR,
    avatar: avatar3,
    date: "21 jan, 2025",
  },
  {
    id: 4,
    category: "Aging",
    title: "Is it Lying or Caring?",
    excerpt:
      "Sometimes caregivers face a hard choice between telling the whole truth and protecting a loved one from distress. We look at when a gentle response is kindness, and when honesty matters most....",
    image: post4,
    author: AUTHOR,
    avatar: avatar1,
    date: "21 jan, 2025",
  },
];

/* Blocks any link navigation if a parent wraps the card in <a> / <Link> */
const blockNavigation = (e) => e.preventDefault();

/* ---------- Small pieces ---------- */

const Badge = ({ category, className = "" }) => (
  <span
    className={`absolute left-3 top-3 z-10 rounded-full px-3 py-[3px] font-['Manrope'] text-[11px] font-medium leading-4 shadow-sm sm:text-xs ${
      CATEGORY_STYLES[category] || "bg-gray-700 text-white"
    } ${className}`}
  >
    {category}
  </span>
);

const AuthorRow = ({ author, avatar, date }) => (
  <div className="flex items-center justify-between gap-3">
    <div className="flex min-w-0 items-center gap-2">
      <img
        src={avatar}
        alt={author}
        loading="lazy"
        className="h-6 w-6 shrink-0 rounded-full bg-gray-200 object-cover"
      />
      <span className="truncate font-['Manrope'] text-[11px] font-semibold text-black sm:text-xs">
        {author}
      </span>
    </div>
    <time className="shrink-0 font-['Manrope'] text-[11px] font-normal text-[#444] sm:text-xs">
      {date}
    </time>
  </div>
);

/* Scroll-reveal wrapper (stagger via `index`) */
const Reveal = ({ index = 0, className = "", children }) => {
  const [ref, inView] = useInView({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`transform-gpu transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
      style={{ transitionDelay: inView ? `${(index % 3) * 100}ms` : "0ms" }}
    >
      {children}
    </div>
  );
};

/* ---------- Cards (no link: cards are not clickable) ---------- */

const FeaturedCard = ({ post }) => (
  <article
    onClick={blockNavigation}
    className="group h-full cursor-default overflow-hidden rounded-2xl bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(0,0,0,0.14)] motion-reduce:transform-none"
  >
    <div className="flex h-full flex-col md:min-h-[300px] md:flex-row">
      {/* Image is absolutely filled so its size never stretches the card */}
      <div className="relative h-[280px] w-full shrink-0 overflow-hidden sm:h-[300px] md:h-auto md:w-[48%]">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          style={{ objectPosition: post.imagePosition || DEFAULT_IMAGE_POSITION }}
          className="absolute inset-0 h-full w-full origin-top object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        <div>
          <span
            className={`inline-block rounded-full px-3 py-[3px] font-['Manrope'] text-[11px] font-medium leading-4 sm:text-xs ${
              CATEGORY_STYLES[post.category]
            }`}
          >
            {post.category}
          </span>
          <h3 className="mt-3 font-['Manrope'] text-[16px] font-medium leading-6 text-black sm:text-[17px]">
            {post.title}
          </h3>
          {/* Always render an excerpt (fallback if the post has none) */}
          <p className="mt-2 line-clamp-6 font-['Manrope'] text-[12px] leading-[18px] text-black sm:text-[13px] sm:leading-5">
            {post.excerpt || DEFAULT_EXCERPT}
          </p>
        </div>
        <AuthorRow author={post.author} avatar={post.avatar} date={post.date} />
      </div>
    </div>
  </article>
);

const PostCard = ({ post }) => (
  <article
    onClick={blockNavigation}
    className="group h-full cursor-default overflow-hidden rounded-2xl bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(0,0,0,0.14)] motion-reduce:transform-none"
  >
    <div className="flex h-full flex-col">
      {/* Taller image box + top-anchored crop so the full head and face are visible */}
      <div className="relative h-[270px] w-full shrink-0 overflow-hidden sm:h-[250px] lg:h-[270px]">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          style={{ objectPosition: post.imagePosition || DEFAULT_IMAGE_POSITION }}
          className="h-full w-full origin-top object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <Badge category={post.category} />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <h3 className="font-['Manrope'] text-[16px] font-medium leading-6 text-black">
            {post.title}
          </h3>
          {/* Text below the image so the card body is filled */}
          <p className="mt-1.5 line-clamp-3 font-['Manrope'] text-[12px] leading-[18px] text-[#333] sm:text-[13px] sm:leading-5">
            {post.excerpt || DEFAULT_EXCERPT}
          </p>
        </div>
        <AuthorRow author={post.author} avatar={post.avatar} date={post.date} />
      </div>
    </div>
  </article>
);

/* ---------- Section ---------- */

const BlogPosts = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  const filtered = useMemo(
    () =>
      activeTab === "Latest Articles"
        ? posts
        : posts.filter((p) => p.category === activeTab),
    [activeTab]
  );

  const [featured, ...rest] = filtered;

  return (
    <section className="w-full overflow-hidden bg-white py-10 md:py-14">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        {/* Filter tabs (wraps on mobile, no horizontal scroll) */}
        <div className="flex justify-center">
          <nav
            aria-label="Blog categories"
            className="max-w-full rounded-3xl bg-[#FFF3CC] px-2 py-2 sm:rounded-full sm:px-4"
          >
            <ul className="flex flex-wrap items-center justify-center gap-1 sm:gap-3">
              {TABS.map((tab) => {
                const active = tab === activeTab;
                return (
                  <li key={tab}>
                    <button
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      aria-pressed={active}
                      className={`relative whitespace-nowrap rounded-full hover:cursor-pointer px-3 py-1.5 font-['Manrope'] text-[13px] transition-colors duration-300 sm:px-4 sm:text-[15px] ${
                        active
                          ? "font-medium text-[#B52A10]"
                          : "text-black hover:text-[#B52A10]"
                      }`}
                    >
                      {tab}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0.5 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#B52A10] transition-all duration-300 ${
                          active ? "w-1/2 opacity-100" : "w-0 opacity-0"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Grid (key remounts on tab change so cards re-animate) */}
        {filtered.length > 0 ? (
          <div
            key={activeTab}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-6"
          >
            <Reveal index={0} className="sm:col-span-2 lg:col-span-2">
              <FeaturedCard post={featured} />
            </Reveal>

            {rest.map((post, i) => (
              <Reveal key={post.id} index={i + 1} className="">
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center font-['Manrope'] text-gray-600">
            No articles found in this category yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default BlogPosts;