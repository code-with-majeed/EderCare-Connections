// Single source of SEO data for every public page.
// Used by the sitemap build step (scripts/generate-sitemap.js), the <Seo>
// component and the prerender script.
//
// Rules:
// - path: canonical path, always with a trailing slash ("/" for home).
// - lastmod: fixed date (YYYY-MM-DD). Change it by hand ONLY when that page's
//   content really changes. Never use the build date.
// - title (< 60 chars) / description (< 155 chars): DRAFTS, pending client
//   approval. See SEO_DRAFT.md.
// - ogImage: TODO replace with "/og-image.jpg" (1200x630) once the client
//   supplies it, and switch TWITTER_CARD to "summary_large_image".
// - noindex (optional): true adds <meta name="robots" content="noindex">.

export const SITE_URL = "https://eldercareva.com";
export const SITE_NAME = "ElderCare Connections";

// TODO: "/og-image.jpg" once supplied by the client.
export const DEFAULT_OG_IMAGE = "/logo.png";
// "summary" suits the square-ish logo; use "summary_large_image" with og-image.jpg.
export const TWITTER_CARD = "summary";

export const pages = [
  {
    path: "/",
    title: "ElderCare Connections | Care Management in Fredericksburg",
    description:
      "Care management, hospital discharge planning, healthcare advocacy and long-term care Medicaid help in Fredericksburg, VA. Free phone consultation.",
    ogImage: DEFAULT_OG_IMAGE,
    lastmod: "2026-12-18",
    inSitemap: true,
  },
  {
    path: "/our-team/",
    title: "Our Care Team | ElderCare Connections",
    description:
      "Meet the ElderCare Connections care team in Fredericksburg, VA: compassionate, experienced, and dedicated to personalized support at every step.",
    ogImage: DEFAULT_OG_IMAGE,
    lastmod: "2026-12-18",
    inSitemap: true,
  },
  {
    path: "/blogs/",
    title: "The ElderCare Blog | ElderCare Connections",
    description:
      "Information, tips, resources and recommendations about aging and caregiving for seniors, their families and their caregivers.",
    ogImage: DEFAULT_OG_IMAGE,
    lastmod: "2026-12-18",
    inSitemap: true,
  },
  {
    path: "/contact/",
    title: "Contact Us | ElderCare Connections, Fredericksburg VA",
    description:
      "Schedule a free phone consultation with the ElderCare Connections care team. Call 540-419-4387 or fill out our contact form. Fredericksburg, VA.",
    ogImage: DEFAULT_OG_IMAGE,
    lastmod: "2026-12-18",
    inSitemap: true,
  },
  {
    path: "/privacy/",
    title: "Privacy Policy | ElderCare Connections",
    description:
      "How ElderCare Connections may collect, use and protect the information you share when you contact us or request a consultation.",
    ogImage: DEFAULT_OG_IMAGE,
    lastmod: "2026-12-18",
    // Page still contains sample policy text. Set noindex: false and
    // inSitemap: true once the client's real policy is in place.
    noindex: true,
    inSitemap: false,
  },
];

// Not a public page: rendered for unknown URLs, never in the sitemap, noindex.
export const notFoundPage = {
  title: "Page Not Found | ElderCare Connections",
};

// Absolute canonical URL for a path, e.g. "/our-team/" -> "https://eldercareva.com/our-team/"
export const absoluteUrl = (path) => `${SITE_URL}${path}`;

export const getPage = (path) => pages.find((p) => p.path === path);
