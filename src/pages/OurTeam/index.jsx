import React from "react";
import TeamHero from "./Teamhero";
import TeamMembers from "./TeamMembers";
import Trustedby from "./Trustedby";
import Seo from "../../seo/Seo";

const OurTeam = () => {
  return (
    <>
      <Seo path="/our-team/" />
      <TeamHero />
      <TeamMembers />
      <Trustedby />
    </>
  );
};

export default OurTeam;