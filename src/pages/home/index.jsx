import React from "react";
import Hero from "./Hero";
import Whatsonyourmind from "./Whatsonyourmind";
import OurPurpose from "./OurPurpose";
import HowWeHelp from "./HowWeHelp";
import GeriatricCareServices from "./GeriatricCareServices";
import WhyElderCare from "./WhyElderCare";
import HowItWorks from "./HowItWorks";
import OurBlogs from "./OurBlogs";
import Testimonials from "./Testimonials";
import TrustedBy from "./TrustedBy";
import Seo from "../../seo/Seo";
import { localBusiness } from "../../seo/localBusiness";

const Home = () => {
  return (
    <div>
      <Seo path="/" jsonLd={localBusiness} />
      <Hero />
      <Whatsonyourmind />
      <GeriatricCareServices />
      <HowWeHelp />
      <HowItWorks />
      <OurPurpose />
      <WhyElderCare />
      <OurBlogs />
      <Testimonials />
      <TrustedBy />
    </div>
  );
};

export default Home;