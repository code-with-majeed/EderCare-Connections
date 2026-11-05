import React from "react";
import BlogsHero from "./BlogsHero";
import BlogPosts from "./BlogPost";
import TrustedBy from "../OurTeam/Trustedby";

const OurTeam = () => {
  return (
    <>
      <BlogsHero />
      <BlogPosts />
      <TrustedBy title="Trusted By Hundreds" />
    </>
  );
};

export default OurTeam;