# SEO draft — for client approval

Status: **DRAFT, not approved.** Please review each title and description and mark it approved or send changes.

All text is based on what the site already says. Titles are under 60 characters and descriptions under 155, so search engines show them in full. Source of truth in code: `src/seo/pages.js`.

| Path | Draft title | Chars | Draft meta description | Chars | Approved? |
|---|---|---|---|---|---|
| `/` | ElderCare Connections \| Care Management in Fredericksburg | 57 | Care management, hospital discharge planning, healthcare advocacy and long-term care Medicaid help in Fredericksburg, VA. Free phone consultation. | 146 | ☐ |
| `/our-team/` | Our Care Team \| ElderCare Connections | 37 | Meet the ElderCare Connections care team in Fredericksburg, VA: compassionate, experienced, and dedicated to personalized support at every step. | 144 | ☐ |
| `/blogs/` | The ElderCare Blog \| ElderCare Connections | 42 | Information, tips, resources and recommendations about aging and caregiving for seniors, their families and their caregivers. | 125 | ☐ |
| `/contact/` | Contact Us \| ElderCare Connections, Fredericksburg VA | 53 | Schedule a free phone consultation with the ElderCare Connections care team. Call 540-419-4387 or fill out our contact form. Fredericksburg, VA. | 144 | ☐ |
| `/privacy/` | Privacy Policy \| ElderCare Connections | 38 | How ElderCare Connections may collect, use and protect the information you share when you contact us or request a consultation. | 127 | ☐ *(currently `noindex`, not in sitemap; see below)* |
| 404 (any unknown URL) | Page Not Found \| ElderCare Connections | 38 | *(none — page is `noindex`)* | – | n/a |

## Also needs the client

- **Share image:** a 1200×630 image for `og-image.jpg` (used when the site is shared on Facebook, LinkedIn, etc.). The logo is used until then.
- **Business address:** please confirm the business address. It must match the Google Business Profile exactly (same wording and format). For now the Google business data (LocalBusiness JSON-LD) only says Fredericksburg, VA, US; the P.O. Box shown on the Contact page is not used there.
- **Other business details** not shown on the site, so left out for now: email, opening hours, social media profile links.
- **Privacy Policy — still sample text.** The page says *"Sample policy content"* and contains placeholder sentences ("In a real policy, this section should…"). Until the real policy arrives it is set to `noindex` and left out of the sitemap; the page and the footer link stay as they are. When the real policy is in place, set `noindex: false` and `inSitemap: true` for `/privacy/` in `src/seo/pages.js`.
