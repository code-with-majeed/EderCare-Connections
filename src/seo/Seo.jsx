// Per-page <head> tags, using React 19's built-in metadata support:
// <title>, <meta> and <link> rendered here are hoisted into document.head.
//
// Usage:
//   <Seo path="/our-team/" />             public page, data from src/seo/pages.js
//   <Seo path="/" jsonLd={localBusiness} /> plus a JSON-LD block
//   <Seo notFound />                       404: title + noindex only
import React from "react";
import {
  absoluteUrl,
  getPage,
  notFoundPage,
  TWITTER_CARD,
} from "./pages";

const Seo = ({ path, notFound = false, jsonLd }) => {
  if (notFound) {
    return (
      <>
        <title>{notFoundPage.title}</title>
        <meta name="robots" content="noindex" />
      </>
    );
  }

  const page = getPage(path);
  if (!page) {
    if (import.meta.env.DEV) {
      console.warn(`<Seo>: no entry for "${path}" in src/seo/pages.js`);
    }
    return null;
  }

  const url = absoluteUrl(page.path);
  const image = absoluteUrl(page.ogImage);

  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      {page.noindex && <meta name="robots" content="noindex" />}

      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content={TWITTER_CARD} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
};

export default Seo;
