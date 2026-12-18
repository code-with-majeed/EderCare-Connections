import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// index.html has default SEO tags in <head>, marked data-prerendered (for
// crawlers that don't run JavaScript). <Seo> renders each page's own tags, so
// remove the static ones first to avoid duplicate titles/meta tags.
document
  .querySelectorAll("head [data-prerendered]")
  .forEach((el) => el.remove());

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);