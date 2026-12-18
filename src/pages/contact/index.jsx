import React from "react";
import ContactHero from "./ContactHero";
import ContactForm from "./ContactForm";
import Seo from "../../seo/Seo";

const Contact = () => {
  return (
    <>
      <Seo path="/contact/" />
      <ContactHero />
      <ContactForm />
    </>
  );
};

export default Contact;