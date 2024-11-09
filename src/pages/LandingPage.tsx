import { Button, Grid } from "@mui/material";
import React from "react";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import { Card, CardListOneRow } from "@/index";
import Image from "next/image";
import landingImage from "@/images/landingImage.jpg";
const LandingPage = () => {
  return (
    <div className="mx-14">
      {/* landingImage */}
      <div className="landingImageConatiner relative rounded-xl mt-5 mb-7 overflow-hidden">
        <Image src={landingImage} alt="landingimage" />
        <a href="#cardListOneRowContainer1">
          <Button
            variant="contained"
            sx={{ background: "white", color: "black" }}
            className="absolute ml-2 left-80 top-60"
          >
            Shop now
            <KeyboardDoubleArrowRightIcon
              sx={{ fontSize: "1rem", marginLeft: ".3rem" }}
            />
          </Button>
        </a>
      </div>
      {/* first card list */}
      <div
        id="cardListOneRowContainer1"
        className="cardListOneRowContainer1 mb-7"
      >
        <CardListOneRow />
      </div>
      {/* top products and ad grid */}
      <div className="w-full h-[685px] flex mb-7 ">
        <div
          className={`w-[40%] h-full bg-white rounded-xl shadow-lg flex nmjustify-center flex-col p-4 pb-10`}
        >
          <p className="cardListTitle text-xl mb-3 poppins font-light">
            Top Clothings
          </p>
          <div className="cardListGrid grid grid-cols-2 gap-6">
            <Card
              product={{
                name: "Watch",
                price: "1300",
                image:
                  "https://i5.walmartimages.com/seo/LG-27-UltraGear-FHD-1ms-165Hz-Gaming-Monitor-with-AMD-FreeSync-Premium-Black-Stabilizer-1920-x-1080-27GQ40W-B_e4036b67-de28-4cab-b2d4-ba2a820d6c88.28d9140e64afac9f20c8c102a5e91468.jpeg",
              }}
            />
            <Card
              product={{
                name: "Watch",
                price: "1300",
                image:
                  "https://i5.walmartimages.com/asr/8de78d17-0283-49b3-a074-00720ca6ad0c.5b875553625c30a4416ad0545562a447.jpeg",
              }}
            />
            <Card
              product={{
                name: "Watch",
                price: "1300",
                image:
                  "https://yantranepal.com/wp-content/uploads/2024/03/Colors-C12i-Simple-and-Affordable-Feature-Phone-1.webp",
              }}
            />
            <Card
              product={{
                name: "Watch",
                price: "1300",
                image:
                  "https://i5.walmartimages.com/seo/LG-27-UltraGear-FHD-1ms-165Hz-Gaming-Monitor-with-AMD-FreeSync-Premium-Black-Stabilizer-1920-x-1080-27GQ40W-B_e4036b67-de28-4cab-b2d4-ba2a820d6c88.28d9140e64afac9f20c8c102a5e91468.jpeg",
              }}
            />
          </div>
        </div>
        <div className="w-[60%] h-full bg-gray-400 "></div>
      </div>
      {/* second card list */}
      <div className="cardListOneRowContainer2 mb-7">
        <CardListOneRow />
      </div>
    </div>
  );
};

export default LandingPage;
