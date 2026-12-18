import React from "react";
import BlogsHero from "./BlogsHero";
import BlogPosts from "./BlogPost";
import TrustedBy from "../OurTeam/Trustedby";
import Seo from "../../seo/Seo";

const OurTeam = () => {
  return (
    <>
      <Seo path="/blogs/" />
      <BlogsHero />
      <BlogPosts />
      <TrustedBy title="Trusted By Hundreds" />
    </>
  );
};

export default OurTeam;