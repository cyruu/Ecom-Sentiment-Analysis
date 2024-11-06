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
      </div>
      {/* first card list */}
      <div className="cardListOneRowContainer mb-7">
        <CardListOneRow />
      </div>
      {/* top products and ad grid */}
      <div className="w-full h-max flex mb-7">
        <div className="w-[40%] h-full bg-white rounded-xl shadow-lg flex justify-center flex-col p-4">
          <p className="cardListTitle text-xl mb-3 poppins font-light">
            Best Of Products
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
                  "https://i5.walmartimages.com/seo/LG-27-UltraGear-FHD-1ms-165Hz-Gaming-Monitor-with-AMD-FreeSync-Premium-Black-Stabilizer-1920-x-1080-27GQ40W-B_e4036b67-de28-4cab-b2d4-ba2a820d6c88.28d9140e64afac9f20c8c102a5e91468.jpeg",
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
        <div className="w-[60%] h-full bg-green-400 "></div>
      </div>
    </div>
  );
};

export default LandingPage;
