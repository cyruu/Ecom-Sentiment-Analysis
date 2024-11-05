import { Button } from "@mui/material";
import React from "react";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";

import Image from "next/image";
import landingImage from "@/images/landingImage.jpg";
const LandingPage = () => {
  return (
    <div className="">
      <div className="rounded-xl m-7 overflow-hidden">
        <Image src={landingImage} alt="landingimage" />
      </div>
    </div>
  );
};

export default LandingPage;
