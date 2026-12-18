// LocalBusiness JSON-LD for the home page.
// Uses ONLY details already shown on the site:
//   - name, phone, city/state: Contact page (ContactForm.jsx)
//   - service area: Home hero and Footer
//   - logo: navbar logo
// Fields marked TODO are not shown on the site; the client must supply them.
// Do not add reviews/ratings here.
import { SITE_URL, SITE_NAME } from "./pages";

export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`, // TODO: real photo or /og-image.jpg
  telephone: "+1-540-419-4387",
  // City/state only. The site shows just a P.O. Box, which is not used here.
  // TODO: client to confirm the business address; it must match her Google
  // Business Profile exactly.
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fredericksburg",
    addressRegion: "VA",
    addressCountry: "US",
  },
  // Exactly as listed on the site (Home hero "Our Service Areas").
  areaServed: [
    "Fredericksburg",
    "Stafford",
    "Spotsylvania",
    "Caroline",
    "King George",
  ],
  // TODO: email (not shown on the site)
  // TODO: openingHours (not shown on the site)
  // TODO: sameAs social profile URLs (footer social links are commented out)
};
